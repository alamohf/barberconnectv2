import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Barbearia, RaioFiltro } from '../types/barber';
import { Coordinates } from '../services/GeoService';
import { PinMapaFactory } from '../services/PinMapaFactory';

interface MapaLeafletProps {
  userLocation: Coordinates;
  barbearias: Barbearia[];
  selectedId: string | null;
  raioKm: RaioFiltro;
  onSelectBarbearia: (barbearia: Barbearia) => void;
}

export const MapaLeaflet: React.FC<MapaLeafletProps> = ({
  userLocation,
  barbearias,
  selectedId,
  raioKm,
  onSelectBarbearia,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const radiusLayerRef = useRef<L.Circle | null>(null);

  // Inicializa o mapa Leaflet uma única vez
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [userLocation.lat, userLocation.lng],
      zoom: 12,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      radiusLayerRef.current = null;
    };
  }, []);

  // Atualiza círculo de raio e centro do usuário
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (radiusLayerRef.current) {
      radiusLayerRef.current.remove();
    }

    radiusLayerRef.current = L.circle([userLocation.lat, userLocation.lng], {
      radius: raioKm * 1000,
      color: '#0F172A',
      weight: 1.5,
      opacity: 0.45,
      fillColor: '#0F172A',
      fillOpacity: 0.04,
      dashArray: '6 6',
    }).addTo(map);

    const zoomByRadius = raioKm === 5 ? 13 : raioKm === 10 ? 12 : 11;
    map.setView([userLocation.lat, userLocation.lng], zoomByRadius, { animate: true });
  }, [userLocation.lat, userLocation.lng, raioKm]);

  // Atualiza marcadores via PinMapaFactory
  useEffect(() => {
    const layer = markersLayerRef.current;
    if (!layer) return;

    layer.clearLayers();

    // Pino de localização do usuário
    L.marker([userLocation.lat, userLocation.lng], {
      icon: PinMapaFactory.createUserLocationIcon(),
      zIndexOffset: 100,
    })
      .bindTooltip('Sua localização de busca', { direction: 'top' })
      .addTo(layer);

    // Pinos das barbearias filtradas
    barbearias.forEach((barbearia) => {
      const isSelected = barbearia.id === selectedId;
      const isPro = barbearia.subscription_tier === 'pro';

      const marker = L.marker([barbearia.lat, barbearia.lng], {
        icon: PinMapaFactory.createIcon(barbearia, isSelected),
        zIndexOffset: isSelected ? 1000 : isPro ? 500 : 200,
      });

      marker.on('click', () => {
        onSelectBarbearia(barbearia);
      });

      marker.bindTooltip(
        `${barbearia.nome} (${barbearia.distancia_km.toFixed(1).replace('.', ',')} km)`,
        { direction: 'top', offset: [0, -36] }
      );

      marker.addTo(layer);
    });
  }, [barbearias, selectedId, userLocation.lat, userLocation.lng, onSelectBarbearia]);

  return (
    <div className="relative w-full h-[300px] sm:h-[380px] lg:h-[560px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
      <div
        ref={containerRef}
        className="w-full h-full"
        aria-label="Mapa interativo de barbearias inclusivas e barbeiros surdos"
      />
    </div>
  );
};
