import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Edit3,
  Lock,
  Monitor,
  Scissors,
  Sparkles,
  Star,
} from 'lucide-react';
import { SimulationMode, VisualCutSelection } from '../types/barber';
import {
  ACABAMENTOS_PEZINHO,
  ALTURAS_TOPO,
  BARBA_OPCOES,
  CalculadoraCorteService,
  ESTILOS_TOPO,
  PENTES_LATERAIS,
  SOBRANCELHA_EXTRA,
} from '../services/CalculadoraCorteService';
import {
  AlturaTopoGlyph,
  BarbaGlyph,
  EstiloTopoGlyph,
  PenteGlyph,
  PezinhoGlyph,
} from './HaircutVisualGlyph';
import { LiveHaircutPreview } from './LiveHaircutPreview';

interface TelaBancadaVisualProps {
  simulationMode: SimulationMode;
  onAtivarProTrial: () => void;
  onVoltarMapa: () => void;
}

const DEFAULT_SELECTION: VisualCutSelection = {
  estiloTopo: 'degrade',
  alturaTopo: 'medio',
  penteLaterais: 'pente1',
  acabamentoPezinho: 'disfarcado',
  barba: 'sem_barba',
  sobrancelha: false,
};

export const TelaBancadaVisual: React.FC<TelaBancadaVisualProps> = ({
  simulationMode,
  onAtivarProTrial,
  onVoltarMapa,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 'resumo'>(1);
  const [selection, setSelection] = useState<VisualCutSelection>(DEFAULT_SELECTION);
  const [corteIniciado, setCorteIniciado] = useState(false);

  const calculo = useMemo(() => CalculadoraCorteService.calcular(selection), [selection]);

  // Controle de Acesso: Bloqueio para Modo Barbeiro Free
  if (simulationMode === 'barbeiro_free') {
    return (
      <main className="max-w-3xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center mb-5">
            <Lock className="w-6 h-6" aria-hidden="true" />
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 text-balance">
            Bancada de Atendimento Visual exclusiva do Plano Pro
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Você está testando o perfil <strong className="text-slate-900">Barbeiro Free</strong>. Para usar a tela interativa na cadeira com pré-visualização ao vivo e aparecer em destaque no mapa, ative o Plano Pro.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-slate-800 border-t border-b border-slate-100 py-5">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Bancada Visual na Cadeira:</strong> monte estilo, altura, pente e barba por toque com pré-visualização gráfica dinâmica em tempo real.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Resumo em Alto Contraste (WCAG AAA):</strong> tela final escura com amarelo vibrante para confirmação sem erro antes de ligar a máquina.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Destaque no Mapa + WhatsApp Direto:</strong> prioridade na busca bilateral e botão direto para contato dos clientes.
              </span>
            </li>
          </ul>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onAtivarProTrial}
              className="flex-1 min-h-[52px] px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Star className="w-5 h-5 fill-slate-950 shrink-0" aria-hidden="true" />
              <span>Ativar Trial de 14 dias / Assinar Pro (R$ 49/mês)</span>
            </button>

            <button
              type="button"
              onClick={onVoltarMapa}
              className="min-h-[52px] px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm cursor-pointer transition-colors"
            >
              Voltar ao Mapa
            </button>
          </div>
        </div>
      </main>
    );
  }

  // Tela Final — Resumo em Alto Contraste (WCAG AAA >= 7:1)
  if (step === 'resumo') {
    const estiloMeta = ESTILOS_TOPO.find((e) => e.id === selection.estiloTopo) ?? ESTILOS_TOPO[0];
    const alturaMeta = ALTURAS_TOPO.find((a) => a.id === selection.alturaTopo) ?? ALTURAS_TOPO[1];
    const penteMeta = PENTES_LATERAIS.find((p) => p.id === selection.penteLaterais) ?? PENTES_LATERAIS[1];
    const pezinhoMeta =
      ACABAMENTOS_PEZINHO.find((a) => a.id === selection.acabamentoPezinho) ?? ACABAMENTOS_PEZINHO[0];
    const barbaMeta = BARBA_OPCOES.find((b) => b.id === selection.barba) ?? BARBA_OPCOES[0];

    return (
      <section
        aria-label="Resumo do corte em alto contraste"
        className="min-h-[calc(100vh-110px)] bg-[#09090B] text-[#FFFFFF] px-3 sm:px-6 py-6 sm:py-10"
      >
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-800 pb-5">
            <div>
              <p className="text-sm font-bold tracking-wide text-[#FACC15]">
                CONFIRMAÇÃO VISUAL NA CADEIRA · ALTO CONTRASTE
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#FFFFFF] mt-1">
                Confira seu corte antes de começar
              </h1>
            </div>

            <div className="bg-[#18181B] border-2 border-[#FACC15] rounded-2xl px-5 py-3 text-left sm:text-right shrink-0">
              <p className="text-xs font-bold text-[#FFFFFF]">VALOR TOTAL · TEMPO ESTIMADO</p>
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#FACC15] mt-0.5">
                {CalculadoraCorteService.formatarMoeda(calculo.valorTotal)}
              </p>
              <p className="font-mono tabular-nums text-sm font-bold text-[#FFFFFF]">
                {calculo.tempoEstimadoMin} minutos
              </p>
            </div>
          </div>

          {/* Pré-visualização gráfica ao vivo em alto contraste */}
          <LiveHaircutPreview selection={selection} isHighContrast={true} />

          {/* Grade de escolhas em alto contraste (>= 7:1) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#18181B] border border-zinc-700 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#09090B] border border-zinc-700 flex items-center justify-center text-[#FACC15] shrink-0">
                <EstiloTopoGlyph estilo={selection.estiloTopo} className="w-12 h-12" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#FACC15]">PASSO 1 · TOPO E ESTILO</p>
                <p className="font-display text-xl font-bold text-[#FFFFFF] mt-0.5">
                  {estiloMeta.titulo}
                </p>
                <p className="text-base font-semibold text-[#FFFFFF] mt-0.5">
                  Altura: <span className="text-[#FACC15]">{alturaMeta.titulo}</span>
                </p>
              </div>
            </div>

            <div className="bg-[#18181B] border border-zinc-700 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#09090B] border border-zinc-700 flex items-center justify-center text-[#FACC15] shrink-0">
                <PenteGlyph pente={selection.penteLaterais} className="w-12 h-12" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#FACC15]">PASSO 2 · LATERAIS E PEZINHO</p>
                <p className="font-display text-xl font-bold text-[#FFFFFF] mt-0.5">
                  {penteMeta.titulo}
                </p>
                <p className="text-base font-semibold text-[#FFFFFF] mt-0.5">
                  Pezinho: <span className="text-[#FACC15]">{pezinhoMeta.titulo}</span>
                </p>
              </div>
            </div>

            <div className="bg-[#18181B] border border-zinc-700 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#09090B] border border-zinc-700 flex items-center justify-center text-[#FACC15] shrink-0">
                <BarbaGlyph opcao={selection.barba} className="w-12 h-12" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#FACC15]">PASSO 3 · BARBA</p>
                <p className="font-display text-xl font-bold text-[#FFFFFF] mt-0.5">
                  {barbaMeta.titulo}
                </p>
                <p className="text-sm text-[#FFFFFF] mt-0.5">{barbaMeta.subtitulo}</p>
              </div>
            </div>

            <div className="bg-[#18181B] border border-zinc-700 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#09090B] border border-zinc-700 flex items-center justify-center text-[#FACC15] shrink-0">
                <BarbaGlyph opcao="sobrancelha" className="w-12 h-12" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#FACC15]">EXTRA · SOBRANCELHA</p>
                <p className="font-display text-xl font-bold text-[#FFFFFF] mt-0.5">
                  {selection.sobrancelha ? 'Incluída (Alinhar)' : 'Não incluída'}
                </p>
                <p className="text-sm font-mono tabular-nums text-[#FFFFFF] mt-0.5">
                  {selection.sobrancelha
                    ? `+ ${CalculadoraCorteService.formatarMoeda(SOBRANCELHA_EXTRA.preco)}`
                    : 'Sem custo adicional'}
                </p>
              </div>
            </div>
          </div>

          {corteIniciado ? (
            <div className="bg-[#18181B] border-2 border-[#FACC15] rounded-2xl p-6 text-center space-y-4">
              <CheckCircle2 className="w-14 h-14 text-[#FACC15] mx-auto" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#FFFFFF]">
                Corte Confirmado! Pode iniciar o atendimento.
              </h2>
              <p className="text-base text-[#FFFFFF] max-w-xl mx-auto">
                Todas as especificações foram combinadas visualmente. Bom atendimento!
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setCorteIniciado(false);
                    setSelection(DEFAULT_SELECTION);
                    setStep(1);
                  }}
                  className="min-h-[54px] px-6 py-3 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-[#09090B] text-base font-extrabold cursor-pointer transition-colors"
                >
                  Novo Atendimento na Cadeira
                </button>
                <button
                  type="button"
                  onClick={() => setCorteIniciado(false)}
                  className="min-h-[54px] px-6 py-3 rounded-xl border-2 border-[#FFFFFF] text-[#FFFFFF] hover:bg-zinc-900 text-base font-bold cursor-pointer transition-colors"
                >
                  Manter Resumo na Tela
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[56px] px-6 py-4 rounded-2xl border-2 border-[#FFFFFF] bg-[#09090B] hover:bg-zinc-900 text-[#FFFFFF] text-base font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Edit3 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Editar Escolhas</span>
              </button>

              <button
                type="button"
                onClick={() => setCorteIniciado(true)}
                className="flex-1 min-h-[60px] px-6 py-4 rounded-2xl bg-[#FACC15] hover:bg-yellow-300 text-[#09090B] text-lg sm:text-xl font-extrabold flex items-center justify-center gap-2.5 cursor-pointer transition-colors"
              >
                <Check className="w-6 h-6 stroke-[3] shrink-0" aria-hidden="true" />
                <span>Confirmar Corte e Iniciar</span>
              </button>
            </div>
          )}
        </div>
      </section>
    );
  }

  // Fluxo interativo Passo 1, Passo 2, Passo 3
  return (
    <main className="max-w-5xl mx-auto px-3 sm:px-6 pt-5 pb-28 space-y-6">
      {/* Cabeçalho da Bancada */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Monitor className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
            <span>Bancada de Atendimento Visual · Uso na Cadeira</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 mt-1">
            Monte o corte passo a passo
          </h1>
        </div>

        <button
          type="button"
          onClick={onVoltarMapa}
          className="self-start sm:self-auto min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Voltar ao Mapa</span>
        </button>
      </div>

      {/* PRÉ-VISUALIZAÇÃO AO VIVO EM TEMPO REAL NA CADEIRA */}
      <LiveHaircutPreview selection={selection} />

      {/* Navegação dos 3 passos */}
      <nav aria-label="Etapas do atendimento visual" className="grid grid-cols-3 gap-2">
        {[
          { num: 1 as const, label: '1. Topo & Estilo' },
          { num: 2 as const, label: '2. Laterais & Pezinho' },
          { num: 3 as const, label: '3. Barba & Extras' },
        ].map((item) => {
          const active = step === item.num;
          const completed = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => setStep(item.num)}
              className={`min-h-[48px] px-2 sm:px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                active
                  ? 'bg-slate-950 text-white border-slate-950'
                  : completed
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {completed && <Check className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />}
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* PASSO 1 — TOPO E ESTILO */}
      {step === 1 && (
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950 mb-3 flex items-center gap-2">
              <Scissors className="w-5 h-5 text-slate-800" aria-hidden="true" />
              <span>Passo 1A — Escolha o Estilo do Topo</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ESTILOS_TOPO.map((estilo) => {
                const selected = selection.estiloTopo === estilo.id;
                return (
                  <button
                    key={estilo.id}
                    type="button"
                    onClick={() => setSelection((prev) => ({ ...prev, estiloTopo: estilo.id }))}
                    aria-pressed={selected}
                    className={`min-h-[112px] p-4 rounded-2xl border-2 text-left flex items-center gap-4 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-slate-950 text-white border-slate-950 shadow-md'
                        : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <div
                      className={`w-16 h-16 rounded-xl flex items-center justify-center shrink-0 ${
                        selected ? 'bg-slate-800 text-amber-400' : 'bg-slate-100 text-slate-900'
                      }`}
                    >
                      <EstiloTopoGlyph estilo={estilo.id} className="w-12 h-12" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-base sm:text-lg font-bold leading-tight">
                        {estilo.titulo}
                      </p>
                      <p className={`text-xs mt-1 ${selected ? 'text-slate-300' : 'text-slate-600'}`}>
                        {estilo.subtitulo}
                      </p>
                      <p
                        className={`mt-2 font-mono tabular-nums text-xs font-bold ${
                          selected ? 'text-amber-300' : 'text-slate-900'
                        }`}
                      >
                        {CalculadoraCorteService.formatarMoeda(estilo.preco)} · {estilo.tempoMin} min
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950 mb-3">
              Passo 1B — Altura do Topo
            </h2>
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
              {ALTURAS_TOPO.map((altura) => {
                const selected = selection.alturaTopo === altura.id;
                return (
                  <button
                    key={altura.id}
                    type="button"
                    onClick={() => setSelection((prev) => ({ ...prev, alturaTopo: altura.id }))}
                    aria-pressed={selected}
                    className={`min-h-[116px] p-3 sm:p-4 rounded-2xl border-2 flex flex-col items-center justify-center text-center gap-2 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <AlturaTopoGlyph
                      altura={altura.id}
                      className={`w-10 h-10 ${selected ? 'text-amber-400' : 'text-slate-800'}`}
                    />
                    <span className="font-display text-sm sm:text-base font-bold">{altura.titulo}</span>
                    <span className={`text-[11px] leading-tight ${selected ? 'text-slate-300' : 'text-slate-600'}`}>
                      {altura.preco > 0
                        ? `+ ${CalculadoraCorteService.formatarMoeda(altura.preco)}`
                        : 'Incluso'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* PASSO 2 — LATERAIS E ACABAMENTO */}
      {step === 2 && (
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950 mb-3">
              Passo 2A — Pente da Máquina nas Laterais
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PENTES_LATERAIS.map((pente) => {
                const selected = selection.penteLaterais === pente.id;
                return (
                  <button
                    key={pente.id}
                    type="button"
                    onClick={() => setSelection((prev) => ({ ...prev, penteLaterais: pente.id }))}
                    aria-pressed={selected}
                    className={`min-h-[136px] p-3.5 rounded-2xl border-2 flex flex-col items-center justify-center text-center gap-2 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <PenteGlyph
                      pente={pente.id}
                      className={`w-12 h-12 ${selected ? 'text-amber-400' : 'text-slate-900'}`}
                    />
                    <span className="font-display text-sm font-bold leading-tight">{pente.titulo}</span>
                    <span className={`text-xs ${selected ? 'text-slate-300' : 'text-slate-600'}`}>
                      {pente.preco > 0
                        ? `+ ${CalculadoraCorteService.formatarMoeda(pente.preco)}`
                        : 'Incluso'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950 mb-3">
              Passo 2B — Acabamento do Pezinho (Nuca e Contorno)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ACABAMENTOS_PEZINHO.map((pezinho) => {
                const selected = selection.acabamentoPezinho === pezinho.id;
                return (
                  <button
                    key={pezinho.id}
                    type="button"
                    onClick={() =>
                      setSelection((prev) => ({ ...prev, acabamentoPezinho: pezinho.id }))
                    }
                    aria-pressed={selected}
                    className={`min-h-[104px] p-4 rounded-2xl border-2 text-left flex items-center gap-3.5 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <PezinhoGlyph
                      acabamento={pezinho.id}
                      className={`w-11 h-11 shrink-0 ${
                        selected ? 'text-amber-400' : 'text-slate-900'
                      }`}
                    />
                    <div>
                      <p className="font-display text-base font-bold">{pezinho.titulo}</p>
                      <p className={`text-xs mt-0.5 ${selected ? 'text-slate-300' : 'text-slate-600'}`}>
                        {pezinho.subtitulo}
                      </p>
                      <p
                        className={`font-mono tabular-nums text-xs font-bold mt-1 ${
                          selected ? 'text-amber-300' : 'text-slate-800'
                        }`}
                      >
                        {pezinho.preco > 0
                          ? `+ ${CalculadoraCorteService.formatarMoeda(pezinho.preco)} · +${pezinho.tempoMin} min`
                          : 'Incluso'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* PASSO 3 — BARBA E EXTRAS */}
      {step === 3 && (
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950 mb-3">
              Passo 3A — Barba
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {BARBA_OPCOES.map((barba) => {
                const selected = selection.barba === barba.id;
                return (
                  <button
                    key={barba.id}
                    type="button"
                    onClick={() => setSelection((prev) => ({ ...prev, barba: barba.id }))}
                    aria-pressed={selected}
                    className={`min-h-[120px] p-4 rounded-2xl border-2 text-left flex items-center gap-3.5 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <BarbaGlyph
                      opcao={barba.id}
                      className={`w-12 h-12 shrink-0 ${
                        selected ? 'text-amber-400' : 'text-slate-900'
                      }`}
                    />
                    <div>
                      <p className="font-display text-base font-bold leading-tight">{barba.titulo}</p>
                      <p className={`text-xs mt-1 ${selected ? 'text-slate-300' : 'text-slate-600'}`}>
                        {barba.subtitulo}
                      </p>
                      <p
                        className={`font-mono tabular-nums text-xs font-bold mt-2 ${
                          selected ? 'text-amber-300' : 'text-slate-900'
                        }`}
                      >
                        {barba.preco > 0
                          ? `+ ${CalculadoraCorteService.formatarMoeda(barba.preco)} · +${barba.tempoMin} min`
                          : 'Sem custo'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950 mb-3">
              Passo 3B — Extra Opcional
            </h2>
            <button
              type="button"
              onClick={() =>
                setSelection((prev) => ({ ...prev, sobrancelha: !prev.sobrancelha }))
              }
              aria-pressed={selection.sobrancelha}
              className={`w-full sm:max-w-md min-h-[104px] p-4 rounded-2xl border-2 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                selection.sobrancelha
                  ? 'bg-slate-950 text-white border-slate-950'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <BarbaGlyph
                  opcao="sobrancelha"
                  className={`w-12 h-12 shrink-0 ${
                    selection.sobrancelha ? 'text-amber-400' : 'text-slate-900'
                  }`}
                />
                <div>
                  <p className="font-display text-base font-bold">{SOBRANCELHA_EXTRA.titulo}</p>
                  <p
                    className={`text-xs mt-0.5 ${
                      selection.sobrancelha ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {SOBRANCELHA_EXTRA.subtitulo}
                  </p>
                  <p
                    className={`font-mono tabular-nums text-xs font-bold mt-1.5 ${
                      selection.sobrancelha ? 'text-amber-300' : 'text-slate-900'
                    }`}
                  >
                    + {CalculadoraCorteService.formatarMoeda(SOBRANCELHA_EXTRA.preco)} · +{SOBRANCELHA_EXTRA.tempoMin} min
                  </p>
                </div>
              </div>

              <span
                className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 ${
                  selection.sobrancelha
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-slate-100 text-slate-800'
                }`}
              >
                {selection.sobrancelha ? 'Incluído' : 'Adicionar'}
              </span>
            </button>
          </div>
        </section>
      )}

      {/* Barra Inferior Fixa: Valor Total (R$) + Tempo Estimado (min) + Navegação */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-[72px] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-slate-600 leading-none">
              Valor Total &amp; Tempo
            </p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-mono tabular-nums text-lg sm:text-2xl font-extrabold text-slate-950">
                {CalculadoraCorteService.formatarMoeda(calculo.valorTotal)}
              </span>
              <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-slate-700 inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-600 shrink-0" aria-hidden="true" />
                <span>{calculo.tempoEstimadoMin} min</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
                aria-label="Voltar ao passo anterior"
                className="min-h-[46px] min-w-[46px] px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev === 1 ? 2 : 3))}
                className="min-h-[46px] px-4 sm:px-5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
              >
                <span>Próximo passo</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep('resumo')}
                className="min-h-[46px] px-4 sm:px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Resumo na Cadeira</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
