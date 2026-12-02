import React from 'react';
import { Calendar, Scissors, Trash2, X } from 'lucide-react';
import { Agendamento } from '../types/barber';
import { CalculadoraCorteService } from '../services/CalculadoraCorteService';

interface AgendamentosDrawerProps {
  open: boolean;
  agendamentos: Agendamento[];
  onClose: () => void;
  onRemover: (id: string) => void;
}

export const AgendamentosDrawer: React.FC<AgendamentosDrawerProps> = ({
  open,
  agendamentos,
  onClose,
  onRemover,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-agendamentos-titulo"
    >
      <div className="w-full sm:max-w-lg max-h-[85vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 shadow-2xl p-4 sm:p-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-slate-900" aria-hidden="true" />
            <h2 id="drawer-agendamentos-titulo" className="font-display text-lg font-bold text-slate-950">
              Agendamentos Salvos ({agendamentos.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar lista de agendamentos"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {agendamentos.length === 0 ? (
          <div className="py-10 text-center">
            <Scissors className="w-8 h-8 text-slate-400 mx-auto mb-2" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-800">Nenhum agendamento registrado ainda.</p>
            <p className="text-xs text-slate-600 mt-1">
              Selecione uma barbearia no mapa para escolher data, horário e serviço.
            </p>
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {agendamentos.map((ag) => (
              <li
                key={ag.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-slate-950 truncate">
                    {ag.barbearia_nome}
                  </p>
                  <p className="text-xs text-slate-700 mt-0.5">
                    Cliente: <span className="font-semibold">{ag.cliente_nome}</span>
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {ag.servico} ·{' '}
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      {CalculadoraCorteService.formatarMoeda(ag.preco)}
                    </span>
                  </p>
                  <p className="text-xs font-mono tabular-nums text-slate-700 mt-1">
                    {ag.data} às {ag.horario}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRemover(ag.id)}
                  aria-label={`Cancelar agendamento em ${ag.barbearia_nome}`}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-red-700 hover:border-red-200 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
