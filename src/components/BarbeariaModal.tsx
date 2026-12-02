import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  EarOff,
  Hand,
  MapPin,
  MessageCircle,
  Monitor,
  Star,
  X,
} from 'lucide-react';
import { Agendamento, Barbearia } from '../types/barber';
import { GeoService } from '../services/GeoService';
import { CalculadoraCorteService } from '../services/CalculadoraCorteService';

interface BarbeariaModalProps {
  barbearia: Barbearia | null;
  agendamentosExistentes: Agendamento[];
  onClose: () => void;
  onAgendar: (novo: Omit<Agendamento, 'id' | 'criado_em'>) => void;
  onAbrirBancadaVisual: () => void;
}

const HORARIOS_DISPONIVEIS = ['09:00', '10:30', '13:30', '15:00', '16:30', '18:00'];

export const BarbeariaModal: React.FC<BarbeariaModalProps> = ({
  barbearia,
  agendamentosExistentes,
  onClose,
  onAgendar,
  onAbrirBancadaVisual,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const [clienteNome, setClienteNome] = useState('');
  const [data, setData] = useState(todayStr);
  const [horario, setHorario] = useState('10:30');
  const [servicoId, setServicoId] = useState(barbearia?.servicos[0]?.id ?? '');
  const [confirmado, setConfirmado] = useState(false);

  if (!barbearia) return null;

  const isPro = barbearia.subscription_tier === 'pro';
  const servicoSelecionado =
    barbearia.servicos.find((s) => s.id === servicoId) ?? barbearia.servicos[0];

  const agendamentosDaBarbearia = agendamentosExistentes.filter(
    (a) => a.barbearia_id === barbearia.id
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!servicoSelecionado) return;

    onAgendar({
      barbearia_id: barbearia.id,
      barbearia_nome: barbearia.nome,
      cliente_nome: clienteNome.trim() || 'Cliente Visitante',
      data,
      horario,
      servico: servicoSelecionado.nome,
      preco: servicoSelecionado.preco,
    });
    setConfirmado(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Olá! Vi o perfil da ${barbearia.nome} no Barber Connect Visual e gostaria de agendar um horário.`
  );
  const whatsappHref = `https://wa.me/${barbearia.whatsapp}?text=${whatsappMessage}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-barbearia-titulo"
    >
      <div className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 shadow-2xl">
        {/* Alça de arraste visual no mobile */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-slate-300" aria-hidden="true" />
        </div>

        <div className="p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              {isPro && (
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 mb-1">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-600" aria-hidden="true" />
                  <span>Destaque · Plano Pro</span>
                </div>
              )}
              <h2
                id="modal-barbearia-titulo"
                className="font-display text-xl font-bold text-slate-950 leading-tight"
              >
                {barbearia.nome}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Profissional: <span className="font-medium text-slate-900">{barbearia.profissional}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes da barbearia"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Endereço e metadados */}
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-sm text-slate-700">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                {barbearia.endereco} — {barbearia.bairro}, {barbearia.cidade}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
              <span className="font-mono tabular-nums font-bold text-slate-900">
                {GeoService.formatDistance(barbearia.distancia_km)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{barbearia.horario_funcionamento}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                Avaliação {barbearia.avaliacao.toFixed(1).replace('.', ',')}
              </span>
            </div>
          </div>

          <p className="mt-3 text-sm text-slate-600 leading-relaxed">{barbearia.bio}</p>

          {/* Selos de Acessibilidade */}
          <div className="mt-4 flex flex-wrap gap-2">
            {barbearia.is_deaf_professional && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-900 text-xs font-semibold">
                <EarOff className="w-3.5 h-3.5 text-blue-700 shrink-0" aria-hidden="true" />
                <span>Barbeiro Surdo</span>
              </div>
            )}
            {barbearia.libras_support && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 text-xs font-semibold">
                <Hand className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
                <span>Atendimento em Libras</span>
              </div>
            )}
            {barbearia.visual_menu_active && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-300 text-slate-900 text-xs font-semibold">
                <Monitor className="w-3.5 h-3.5 text-slate-700 shrink-0" aria-hidden="true" />
                <span>Bancada Visual Ativa</span>
              </div>
            )}
          </div>

          {/* Botão direto para WhatsApp (exclusivo para perfis Pro) */}
          {isPro ? (
            <div className="mt-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chamar direto no WhatsApp</span>
              </a>
            </div>
          ) : (
            <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
              Contato direto via WhatsApp disponível apenas em barbearias do Plano Pro. Utilize o agendamento abaixo.
            </div>
          )}

          {/* Atalho para simular na Bancada Visual se ativa */}
          {barbearia.visual_menu_active && (
            <button
              type="button"
              onClick={onAbrirBancadaVisual}
              className="mt-2.5 w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Monitor className="w-4 h-4 text-slate-700 shrink-0" aria-hidden="true" />
              <span>Montar meu corte na Bancada Visual</span>
            </button>
          )}

          {/* Formulário simples de Agendamento */}
          <div className="mt-6 pt-5 border-t border-slate-200">
            <h3 className="font-display text-base font-bold text-slate-950 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-700" aria-hidden="true" />
              <span>Agendar Horário</span>
            </h3>

            {confirmado ? (
              <div className="mt-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                <div className="flex items-center gap-2 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span>Agendamento confirmado para {barbearia.nome}!</span>
                </div>
                <p className="text-xs text-emerald-900 mt-1">
                  Salvo na sua lista de agendamentos e na agenda da barbearia ({data} às {horario}).
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmado(false)}
                  className="mt-3 min-h-[40px] px-3 py-1.5 rounded-lg bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
                >
                  Fazer outro agendamento
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-3 space-y-3">
                <div>
                  <label htmlFor="ag-nome" className="block text-xs font-semibold text-slate-700 mb-1">
                    Seu nome
                  </label>
                  <input
                    id="ag-nome"
                    type="text"
                    value={clienteNome}
                    onChange={(e) => setClienteNome(e.target.value)}
                    placeholder="Ex: João Pedro"
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div>
                  <label htmlFor="ag-servico" className="block text-xs font-semibold text-slate-700 mb-1">
                    Serviço
                  </label>
                  <select
                    id="ag-servico"
                    value={servicoSelecionado?.id ?? ''}
                    onChange={(e) => setServicoId(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  >
                    {barbearia.servicos.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.nome} — {CalculadoraCorteService.formatarMoeda(s.preco)} ({s.duracao_min} min)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="ag-data" className="block text-xs font-semibold text-slate-700 mb-1">
                      Data
                    </label>
                    <input
                      id="ag-data"
                      type="date"
                      min={todayStr}
                      value={data}
                      onChange={(e) => setData(e.target.value)}
                      required
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="ag-horario" className="block text-xs font-semibold text-slate-700 mb-1">
                      Horário
                    </label>
                    <select
                      id="ag-horario"
                      value={horario}
                      onChange={(e) => setHorario(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    >
                      {HORARIOS_DISPONIVEIS.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Confirmar Agendamento</span>
                </button>
              </form>
            )}

            {agendamentosDaBarbearia.length > 0 && (
              <div className="mt-4 pt-3 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  Agendamentos registrados nesta barbearia ({agendamentosDaBarbearia.length}):
                </p>
                <ul className="space-y-1.5">
                  {agendamentosDaBarbearia.map((item) => (
                    <li
                      key={item.id}
                      className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 flex items-center justify-between gap-2"
                    >
                      <span className="truncate font-medium">
                        {item.cliente_nome} · {item.servico}
                      </span>
                      <span className="font-mono tabular-nums text-slate-900 shrink-0">
                        {item.data} {item.horario}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
