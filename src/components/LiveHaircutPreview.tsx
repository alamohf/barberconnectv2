import React from 'react';
import { VisualCutSelection } from '../types/barber';
import { ESTILOS_TOPO } from '../services/CalculadoraCorteService';

interface LiveHaircutPreviewProps {
  selection: VisualCutSelection;
  className?: string;
  isHighContrast?: boolean;
}

export const LiveHaircutPreview: React.FC<LiveHaircutPreviewProps> = ({
  selection,
  className = 'w-full h-56 sm:h-72',
  isHighContrast = false,
}) => {
  const estiloMeta = ESTILOS_TOPO.find((e) => e.id === selection.estiloTopo) ?? ESTILOS_TOPO[0];
  const fotoUrl = estiloMeta.fotoUrl ?? '/src/assets/images/haircut_degrade_fade_1797557248957.jpg';

  const getClipperGuardLabel = () => {
    switch (selection.penteLaterais) {
      case 'pente0': return 'Pente 0 / Navalhado';
      case 'pente1': return 'Pente 1 (3mm)';
      case 'pente2': return 'Pente 2 (6mm)';
      case 'pente3': return 'Pente 3 (9mm)';
    }
  };

  const getBarbaLabel = () => {
    switch (selection.barba) {
      case 'sem_barba': return 'Sem Barba';
      case 'aparar': return 'Barba Aparada';
      case 'barba_completa': return 'Barba Completa (Terapia)';
    }
  };

  return (
    <div
      className={`rounded-2xl overflow-hidden shadow-md transition-all flex flex-col ${className}`}
      style={{
        backgroundColor: isHighContrast ? '#18181B' : '#0F172A',
        border: `2px solid ${isHighContrast ? '#FACC15' : '#334155'}`,
      }}
    >
      <div className="px-4 py-2.5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between text-xs text-slate-200">
        <span className="font-bold tracking-wider text-amber-400">
          FOTO REAL AO VIVO · PRÉ-VISUALIZAÇÃO NA CADEIRA
        </span>
        <span className="font-mono tabular-nums text-slate-300">
          {estiloMeta.titulo}
        </span>
      </div>

      <div className="relative flex-1 w-full bg-slate-900 overflow-hidden min-h-[180px] sm:min-h-[240px]">
        <img
          src={fotoUrl}
          alt={`Pré-visualização real do corte ${estiloMeta.titulo}`}
          className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-4 text-white">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold">
              Topo: {estiloMeta.titulo} ({selection.alturaTopo})
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-slate-200">
              Laterais: {getClipperGuardLabel()}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-slate-200">
              Barba: {getBarbaLabel()}
            </span>
            {selection.sobrancelha && (
              <span className="px-2.5 py-1 rounded-lg bg-teal-900/90 border border-teal-700 text-teal-200">
                + Sobrancelha
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
