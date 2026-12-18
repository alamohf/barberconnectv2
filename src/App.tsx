import { useCallback, useEffect, useMemo, useState } from 'react';
import { MockBarbeariaRepository } from './repositories/BarbeariaRepository';
import { Coordinates, GeoService, MOSSORO_CENTER } from './services/GeoService';
import { Agendamento, Barbearia, SimulationMode } from './types/barber';
import { TopNavigation } from './components/TopNavigation';
import { TelaMapaDescoberta } from './components/TelaMapaDescoberta';
import { TelaBancadaVisual } from './components/TelaBancadaVisual';
import { BarbeariaModal } from './components/BarbeariaModal';
import { AgendamentosDrawer } from './components/AgendamentosDrawer';
import { PainelProVsFree } from './components/PainelProVsFree';
import { LoginModal } from './components/LoginModal';

function getRouteFromPath(): '/' | '/atendimento-visual' {
  if (typeof window !== 'undefined' && window.location.pathname.includes('atendimento-visual')) {
    return '/atendimento-visual';
  }
  return '/';
}

export default function App() {
  const repository = useMemo(() => new MockBarbeariaRepository(), []);

  const [currentRoute, setCurrentRoute] = useState<'/' | '/atendimento-visual'>(getRouteFromPath);
  const [simulationMode, setSimulationMode] = useState<SimulationMode>('cliente');
  const [userLocation, setUserLocation] = useState<Coordinates>(MOSSORO_CENTER);
  const [locationSourceLabel, setLocationSourceLabel] = useState<string>(
    'Centro de Mossoró/RN (Referência)'
  );
  const [repoVersion, setRepoVersion] = useState(0);

  const [selectedBarbeariaId, setSelectedBarbeariaId] = useState<string | null>(null);
  const [modalBarbeariaId, setModalBarbeariaId] = useState<string | null>(null);
  const [agendamentosOpen, setAgendamentosOpen] = useState(false);
  const [painelBarbeiroOpen, setPainelBarbeiroOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const [agendamentos, setAgendamentos] = useState<Agendamento[]>(() => [
    {
      id: 'ag-seed-1',
      barbearia_id: 'barber-abolicao-inclusiva',
      barbearia_nome: 'Barbearia Abolição Inclusiva',
      cliente_nome: 'André Luiz',
      data: new Date().toISOString().split('T')[0],
      horario: '15:00',
      servico: 'Corte Personalizado Visual',
      preco: 32,
      criado_em: new Date().toISOString(),
    },
    {
      id: 'ag-seed-2',
      barbearia_id: 'barber-abolicao-inclusiva',
      barbearia_nome: 'Barbearia Abolição Inclusiva',
      cliente_nome: 'Marcos Vinicius',
      data: new Date().toISOString().split('T')[0],
      horario: '17:00',
      servico: 'Corte Máquina & Tesoura',
      preco: 32,
      criado_em: new Date().toISOString(),
    },
  ]);

  // Sincroniza histórico de navegação (/ e /atendimento-visual)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(getRouteFromPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((route: '/' | '/atendimento-visual') => {
    setCurrentRoute(route);
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Tenta geolocalização ao iniciar; fallback automático para Mossoró/RN se negada ou distante da região
  const requestUserGps = useCallback((silent = false) => {
    if (!('geolocation' in navigator)) {
      if (!silent) {
        setLocationSourceLabel('GPS indisponível · Mossoró/RN ativo');
      }
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords: Coordinates = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        const distToMossoro = GeoService.calculateDistanceKm(coords, MOSSORO_CENTER);
        if (distToMossoro <= 25) {
          setUserLocation(coords);
          setLocationSourceLabel('GPS ativo (Mossoró/RN)');
        } else {
          setUserLocation(MOSSORO_CENTER);
          setLocationSourceLabel('Mossoró/RN (Base regional para testes)');
        }
      },
      () => {
        setUserLocation(MOSSORO_CENTER);
        setLocationSourceLabel('Centro de Mossoró/RN (Fallback automático)');
      },
      { timeout: 5000 }
    );
  }, []);

  useEffect(() => {
    requestUserGps(true);
  }, [requestUserGps]);

  const barbearias = useMemo(() => {
    void repoVersion;
    return repository.getAll(userLocation);
  }, [repository, userLocation, repoVersion]);

  // Barbeiro simulado principal da conta (ex: Barbearia Abolição Inclusiva)
  const barbeariaLogada = useMemo(
    () => barbearias.find((b) => b.id === 'barber-abolicao-inclusiva') ?? barbearias[2] ?? barbearias[0],
    [barbearias]
  );

  const modalBarbearia = useMemo(
    () => barbearias.find((b) => b.id === modalBarbeariaId) ?? null,
    [barbearias, modalBarbeariaId]
  );

  const handleSelectBarbearia = useCallback((barbearia: Barbearia) => {
    setSelectedBarbeariaId(barbearia.id);
    setModalBarbeariaId(barbearia.id);
  }, []);

  const handleAtivarProTrial = useCallback(() => {
    setSimulationMode('barbeiro_pro');
    if (barbeariaLogada) {
      repository.updateSubscriptionTier(barbeariaLogada.id, 'pro');
      repository.updateSubscriptionTier('barber-abolicao-inclusiva', 'pro');
    }
    setRepoVersion((v) => v + 1);
  }, [repository, barbeariaLogada]);

  const handleChangeSimulationMode = useCallback(
    (mode: SimulationMode) => {
      setSimulationMode(mode);
      if (mode === 'barbeiro_free') {
        if (barbeariaLogada) {
          repository.updateSubscriptionTier(barbeariaLogada.id, 'free');
          repository.updateSubscriptionTier('barber-abolicao-inclusiva', 'free');
        }
        setRepoVersion((v) => v + 1);
      } else if (mode === 'barbeiro_pro') {
        if (barbeariaLogada) {
          repository.updateSubscriptionTier(barbeariaLogada.id, 'pro');
          repository.updateSubscriptionTier('barber-abolicao-inclusiva', 'pro');
        }
        setRepoVersion((v) => v + 1);
      }
    },
    [repository, barbeariaLogada]
  );

  const handleAgendar = useCallback((novo: Omit<Agendamento, 'id' | 'criado_em'>) => {
    const item: Agendamento = {
      ...novo,
      id: `ag-${Date.now()}`,
      criado_em: new Date().toISOString(),
    };
    setAgendamentos((prev) => [item, ...prev]);
  }, []);

  const handleRemoverAgendamento = useCallback((id: string) => {
    setAgendamentos((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      <TopNavigation
        currentRoute={currentRoute}
        onNavigate={navigate}
        simulationMode={simulationMode}
        onChangeSimulationMode={handleChangeSimulationMode}
        agendamentosCount={agendamentos.length}
        onOpenAgendamentos={() => setAgendamentosOpen(true)}
        onOpenLogin={() => setLoginModalOpen(true)}
      />

      {/* Botão rápido no topo se o usuário estiver em Modo Barbeiro para abrir o Painel Pro vs Free */}
      {simulationMode !== 'cliente' && (
        <div className="bg-amber-100 border-b border-amber-200 px-4 py-2.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs sm:text-sm">
            <span className="font-semibold text-amber-950">
              📊 Painel do Barbeiro ({simulationMode === 'barbeiro_pro' ? 'Plano Pro' : 'Plano Free'}): Acompanhe seus ganhos e clientes novos.
            </span>
            <button
              type="button"
              onClick={() => setPainelBarbeiroOpen(true)}
              className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-slate-950 text-white font-bold hover:bg-slate-800 cursor-pointer shrink-0"
            >
              Abrir Painel de Desempenho
            </button>
          </div>
        </div>
      )}

      {currentRoute === '/' ? (
        <div className="space-y-6 pb-12">
          <TelaMapaDescoberta
            barbearias={barbearias}
            userLocation={userLocation}
            locationSourceLabel={locationSourceLabel}
            onRequestUserGps={() => requestUserGps(false)}
            onResetMossoroCenter={() => {
              setUserLocation(MOSSORO_CENTER);
              setLocationSourceLabel('Centro de Mossoró/RN (Referência)');
            }}
            onSelectBarbearia={handleSelectBarbearia}
            selectedBarbeariaId={selectedBarbeariaId}
            simulationMode={simulationMode}
            onIrParaBancadaVisual={() => navigate('/atendimento-visual')}
          />

          {/* Painel Pro vs Free incorporado na visão de barbeiro para acesso direto */}
          {simulationMode !== 'cliente' && barbeariaLogada && (
            <div className="max-w-7xl mx-auto px-3 sm:px-6">
              <PainelProVsFree
                barbearia={barbeariaLogada}
                simulationMode={simulationMode}
                agendamentos={agendamentos}
                onAtivarPro={handleAtivarProTrial}
                onVoltarFree={() => handleChangeSimulationMode('barbeiro_free')}
              />
            </div>
          )}
        </div>
      ) : (
        <TelaBancadaVisual
          simulationMode={simulationMode}
          onAtivarProTrial={handleAtivarProTrial}
          onVoltarMapa={() => navigate('/')}
        />
      )}

      <BarbeariaModal
        barbearia={modalBarbearia}
        agendamentosExistentes={agendamentos}
        onClose={() => setModalBarbeariaId(null)}
        onAgendar={handleAgendar}
        onAbrirBancadaVisual={() => {
          setModalBarbeariaId(null);
          navigate('/atendimento-visual');
        }}
      />

      <AgendamentosDrawer
        open={agendamentosOpen}
        agendamentos={agendamentos}
        onClose={() => setAgendamentosOpen(false)}
        onRemover={handleRemoverAgendamento}
      />

      <LoginModal
        open={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLogin={(mode) => {
          handleChangeSimulationMode(mode);
          setPainelBarbeiroOpen(true);
        }}
      />

      {/* Modal/Drawer do Painel Pro vs Free */}
      {painelBarbeiroOpen && barbeariaLogada && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-painel-barbeiro"
        >
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-4">
              <h3 id="modal-painel-barbeiro" className="font-display text-lg font-bold text-slate-950">
                Painel de Desempenho e Ganhos do Barbeiro
              </h3>
              <button
                type="button"
                onClick={() => setPainelBarbeiroOpen(false)}
                className="min-h-[40px] px-3 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold"
              >
                Fechar
              </button>
            </div>

            <PainelProVsFree
              barbearia={barbeariaLogada}
              simulationMode={simulationMode}
              agendamentos={agendamentos}
              onAtivarPro={() => {
                handleAtivarProTrial();
                setPainelBarbeiroOpen(false);
              }}
              onVoltarFree={() => {
                handleChangeSimulationMode('barbeiro_free');
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
