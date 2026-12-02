import React, { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Crosshair,
  EarOff,
  Hand,
  MapPin,
  MessageCircle,
  Monitor,
  Scissors,
  Star,
} from 'lucide-react';
import { Barbearia, RaioFiltro, SimulationMode } from '../types/barber';
import { Coordinates, GeoService } from '../services/GeoService';
import { FiltroBarbeariaService, FiltrosBusca } from '../services/OrdenacaoBuscaStrategy';
import { CalculadoraCorteService } from '../services/CalculadoraCorteService';
import { MapaLeaflet } from './MapaLeaflet';

interface TelaMapaDescobertaProps {
  barbearias: Barbearia[];
  userLocation: Coordinates;
  locationSourceLabel: string;
  onRequestUserGps: () => void;
  onResetMossoroCenter: () => void;
  onSelectBarbearia: (barbearia: Barbearia) => void;
  selectedBarbeariaId: string | null;
  simulationMode: SimulationMode;
  onIrParaBancadaVisual: () => void;
}

const RAIOS: RaioFiltro[] = [5, 10, 20];

export const TelaMapaDescoberta: React.FC<TelaMapaDescobertaProps> = ({
  barbearias,
  userLocation,
  locationSourceLabel,
  onRequestUserGps,
  onResetMossoroCenter,
  onSelectBarbearia,
  selectedBarbeariaId,
  simulationMode,
  onIrParaBancadaVisual,
}) => {
  const [filtros, setFiltros] = useState<FiltrosBusca>({
    raioKm: 10,
    apenasBarbeiroSurdo: false,
    apenasLibras: false,
    apenasBancadaVisual: false,
    ordenarSoPorDistancia: false,
  });

  const filtroService = useMemo(() => new FiltroBarbeariaService(), []);

  const resultados = useMemo(
    () => filtroService.filtrarEOrdenar(barbearias, filtros),
    [barbearias, filtros, filtroService]
  );

  const toggleFilter = (
    key: 'apenasBarbeiroSurdo' | 'apenasLibras' | 'apenasBancadaVisual' | 'ordenarSoPorDistancia'
  ) => {
    setFiltros((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <main className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-5">
      {/* Cabeçalho editorial bilateral */}
      <section className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
            Barbearias Inclusivas &amp; Barbeiros Surdos perto de você
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Conectando clientes surdos ao atendimento em Libras e clientes ouvintes a barbeiros surdos com Bancada Visual na cadeira.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <MapPin className="w-4 h-4 text-slate-700 shrink-0" aria-hidden="true" />
            <span>{locationSourceLabel}</span>
          </span>
          <button
            type="button"
            onClick={onRequestUserGps}
            className="min-h-[36px] px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Crosshair className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Usar GPS</span>
          </button>
          <button
            type="button"
            onClick={onResetMossoroCenter}
            className="min-h-[36px] px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-semibold cursor-pointer transition-colors"
          >
            Mossoró/RN
          </button>
        </div>
      </section>

      {/* Banner contextual do modo de simulação para testes rápidos */}
      {simulationMode !== 'cliente' && (
        <section
          aria-label="Contexto do modo de simulação"
          className={`p-3.5 sm:p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
            simulationMode === 'barbeiro_pro'
              ? 'bg-amber-50 border-amber-300 text-slate-950'
              : 'bg-slate-100 border-slate-300 text-slate-900'
          }`}
        >
          <div className="text-xs sm:text-sm">
            {simulationMode === 'barbeiro_free' ? (
              <p>
                <strong className="font-bold">Visão Barbeiro Free:</strong> seu perfil aparece no mapa após os estabelecimentos Pro, sem link direto de WhatsApp e com Bancada Visual bloqueada.
              </p>
            ) : (
              <p>
                <strong className="font-bold">Visão Barbeiro Pro ativa:</strong> seu perfil aparece com prioridade e selo Destaque no mapa, link de WhatsApp liberado e Bancada Visual completa na cadeira.
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onIrParaBancadaVisual}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            {simulationMode === 'barbeiro_free' ? 'Testar Bloqueio da Bancada' : 'Abrir Bancada Visual'}
          </button>
        </section>
      )}

      {/* Barra de Filtros e Raio */}
      <section
        aria-label="Filtros de busca e distância"
        className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-3"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Raio de distância */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-700 mr-1">Raio:</span>
            <div
              role="group"
              aria-label="Selecionar raio de distância"
              className="inline-flex items-center p-1 bg-slate-100 rounded-xl gap-1"
            >
              {RAIOS.map((raio) => (
                <button
                  key={raio}
                  type="button"
                  onClick={() => setFiltros((prev) => ({ ...prev, raioKm: raio }))}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold font-mono tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                    filtros.raioKm === raio
                      ? 'bg-slate-950 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {raio} km
                </button>
              ))}
            </div>
          </div>

          {/* Botão rápido de ordenação */}
          <button
            type="button"
            onClick={() => toggleFilter('ordenarSoPorDistancia')}
            aria-pressed={filtros.ordenarSoPorDistancia}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              filtros.ordenarSoPorDistancia
                ? 'bg-slate-950 text-white border-slate-950'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <ArrowUpDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ordenar só por distância</span>
          </button>
        </div>

        {/* Toggles de acessibilidade e recurso */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => toggleFilter('apenasBarbeiroSurdo')}
            aria-pressed={filtros.apenasBarbeiroSurdo}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              filtros.apenasBarbeiroSurdo
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <EarOff className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Barbeiro Surdo</span>
          </button>

          <button
            type="button"
            onClick={() => toggleFilter('apenasLibras')}
            aria-pressed={filtros.apenasLibras}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              filtros.apenasLibras
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Hand className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Atendimento em Libras</span>
          </button>

          <button
            type="button"
            onClick={() => toggleFilter('apenasBancadaVisual')}
            aria-pressed={filtros.apenasBancadaVisual}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              filtros.apenasBancadaVisual
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Monitor className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Apenas Bancada Visual</span>
          </button>
        </div>
      </section>

      {/* Grid Principal: Mapa + Lista Ordenada */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Coluna do Mapa */}
        <div className="lg:col-span-7 space-y-2.5">
          <MapaLeaflet
            userLocation={userLocation}
            barbearias={resultados}
            selectedId={selectedBarbeariaId}
            raioKm={filtros.raioKm}
            onSelectBarbearia={onSelectBarbearia}
          />

          {/* Legenda visual acessível */}
          <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-700">
            <div className="flex items-center gap-1.5 font-medium">
              <span className="w-5 h-5 rounded-full bg-blue-700 text-white inline-flex items-center justify-center shrink-0">
                <EarOff className="w-3 h-3" aria-hidden="true" />
              </span>
              <span>Barbeiro Surdo</span>
            </div>
            <div className="flex items-center gap-1.5 font-medium">
              <span className="w-5 h-5 rounded-full bg-teal-700 text-white inline-flex items-center justify-center shrink-0">
                <Hand className="w-3 h-3" aria-hidden="true" />
              </span>
              <span>Atendimento em Libras</span>
            </div>
            <div className="flex items-center gap-1.5 font-medium">
              <span className="w-5 h-5 rounded-full bg-amber-400 border-2 border-slate-950 text-slate-950 inline-flex items-center justify-center shrink-0">
                <Star className="w-3 h-3 fill-slate-950" aria-hidden="true" />
              </span>
              <span>Plano Pro (Destaque)</span>
            </div>
          </div>
        </div>

        {/* Coluna da Lista de Resultados */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between gap-2 px-1">
            <h2 className="font-display text-base font-bold text-slate-950">
              Resultados ({resultados.length})
            </h2>
            <span className="text-xs font-medium text-slate-600">
              {filtros.ordenarSoPorDistancia
                ? 'Ordem: Menor distância'
                : 'Ordem: Pro primeiro + distância'}
            </span>
          </div>

          {resultados.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center">
              <Scissors className="w-8 h-8 text-slate-400 mx-auto mb-2" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-900">
                Nenhuma barbearia encontrada com esses filtros no raio de {filtros.raioKm} km.
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Experimente aumentar o raio para 10 km ou 20 km, ou limpar um dos filtros acima.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {resultados.map((barbearia) => {
                const isPro = barbearia.subscription_tier === 'pro';
                const isSelected = barbearia.id === selectedBarbeariaId;

                return (
                  <li key={barbearia.id}>
                    <article
                      className={`rounded-2xl border p-4 transition-colors bg-white ${
                        isSelected
                          ? 'border-slate-950 ring-2 ring-slate-950/10'
                          : isPro
                          ? 'border-amber-300'
                          : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          {isPro && (
                            <div className="flex items-center gap-1 text-xs font-bold text-amber-800 mb-0.5">
                              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-600 shrink-0" aria-hidden="true" />
                              <span>Destaque</span>
                            </div>
                          )}
                          <h3 className="font-display text-base font-bold text-slate-950 leading-snug">
                            {barbearia.nome}
                          </h3>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {barbearia.profissional} · {barbearia.bairro}
                          </p>
                        </div>

                        <span className="font-mono tabular-nums text-xs font-bold text-slate-950 bg-slate-100 px-2.5 py-1 rounded-lg shrink-0">
                          {GeoService.formatDistance(barbearia.distancia_km)}
                        </span>
                      </div>

                      {/* Metadados limpos em texto sem cápsulas excessivas */}
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-700">
                        <span className="font-mono tabular-nums font-semibold text-slate-900">
                          A partir de {CalculadoraCorteService.formatarMoeda(barbearia.preco_base)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          ★ {barbearia.avaliacao.toFixed(1).replace('.', ',')}
                        </span>
                      </div>

                      {/* Indicadores de acessibilidade com ícone + texto */}
                      <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                        {barbearia.is_deaf_professional && (
                          <span className="inline-flex items-center gap-1 text-blue-800">
                            <EarOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Barbeiro Surdo</span>
                          </span>
                        )}
                        {barbearia.libras_support && (
                          <span className="inline-flex items-center gap-1 text-teal-800">
                            <Hand className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Libras</span>
                          </span>
                        )}
                        {barbearia.visual_menu_active && (
                          <span className="inline-flex items-center gap-1 text-slate-800">
                            <Monitor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Bancada Visual</span>
                          </span>
                        )}
                      </div>

                      <div className="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectBarbearia(barbearia)}
                          className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                        >
                          Ver Perfil e Agendar
                        </button>

                        {isPro && (
                          <a
                            href={`https://wa.me/${barbearia.whatsapp}?text=${encodeURIComponent(
                              `Olá! Encontrei a ${barbearia.nome} no Barber Connect Visual.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp direto de ${barbearia.nome}`}
                            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
                          >
                            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
};
