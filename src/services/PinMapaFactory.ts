import L from 'leaflet';
import { Barbearia } from '../types/barber';

export class PinMapaFactory {
  public static createIcon(barbearia: Barbearia, isSelected: boolean): L.DivIcon {
    const isPro = barbearia.subscription_tier === 'pro';
    const isDeaf = barbearia.is_deaf_professional;

    // Color encoding:
    // Barbeiro Surdo -> Cobalt Blue (#1D4ED8)
    // Libras / Inclusivo -> Deep Teal (#0F766E)
    // Fallback neutro -> Slate (#334155)
    const baseBg = isDeaf ? '#1D4ED8' : barbearia.libras_support ? '#0F766E' : '#334155';
    const borderColor = isPro ? '#FACC15' : '#FFFFFF';
    const borderWidth = isPro ? '3px' : '2.5px';
    const scaleClass = isSelected ? 'scale-125 ring-4 ring-slate-900/25' : 'hover:scale-110';

    // Clean inline SVG glyph representing Ear/Hand visual accessibility or Libras
    const glyphSvg = isDeaf
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>`;

    const proStarBadge = isPro
      ? `<span style="position:absolute;top:-6px;right:-6px;width:18px;height:18px;border-radius:9999px;background:#FACC15;border:2px solid #09090B;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 4px rgba(0,0,0,0.25);">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="#09090B" stroke="#09090B" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </span>`
      : '';

    const html = `
      <div class="relative flex flex-col items-center transition-transform duration-150 ${scaleClass}" style="width:40px;height:48px;">
        <div style="position:relative;width:36px;height:36px;border-radius:9999px;background:${baseBg};border:${borderWidth} solid ${borderColor};display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(15,23,42,0.3);">
          ${glyphSvg}
          ${proStarBadge}
        </div>
        <div style="width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:8px solid ${isPro ? '#FACC15' : baseBg};margin-top:-2px;"></div>
      </div>
    `;

    return L.divIcon({
      className: 'barber-custom-pin',
      html,
      iconSize: [40, 48],
      iconAnchor: [20, 46],
      popupAnchor: [0, -44],
    });
  }

  public static createUserLocationIcon(): L.DivIcon {
    const html = `
      <div style="width:20px;height:20px;border-radius:9999px;background:#0F172A;border:3px solid #FFFFFF;box-shadow:0 0 0 4px rgba(15,23,42,0.2);"></div>
    `;
    return L.divIcon({
      className: 'barber-custom-pin',
      html,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });
  }
}
