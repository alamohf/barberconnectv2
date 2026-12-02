import { useCallback, useEffect, useMemo, useState } from 'react';
import { MockBarbeariaRepository } from './repositories/BarbeariaRepository';
import { Coordinates, GeoService, MOSSORO_CENTER } from './services/GeoService';
import { Agendamento, Barbearia, SimulationMode } from './types/barber';
import { TopNavigation } from './components/TopNavigation';
import { TelaMapaDescoberta } from './components/TelaMapaDescoberta';
import { TelaBancadaVisual } from './components/TelaBancadaVisual';
import { BarbeariaModal } from './components/BarbeariaModal';
import { AgendamentosDrawer } from './components/AgendamentosDrawer';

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

  const [agendamentos, setAgendamentos] = useState<Agendamento[]>(() => [
    {
      id: 'ag-seed-1',
      barbearia_id: 'barber-maos-de-ouro',
      barbearia_nome: 'Barbearia Mãos de Ouro',
      cliente_nome: 'André Luiz',
      data: new Date().toISOString().split('T')[0],
      horario: '15:00',
      servico: 'Corte Personalizado Visual',
      preco: 38,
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
        // Se o usuário estiver dentro da região de Mossoró (<= 25 km), usa GPS real; caso contrário mantém dados locais de Mossoró visíveis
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
    // repoVersion força recálculo após upgrade simulado Free -> Pro
    void repoVersion;
    return repository.getAll(userLocation);
  }, [repository, userLocation, repoVersion]);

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
    // Também promove a barbearia de simulação Free no repositório para refletir no mapa imediatamente
    repository.updateSubscriptionTier('barber-abolicao-inclusiva', 'pro');
    setRepoVersion((v) => v + 1);
  }, [repository]);

  const handleChangeSimulationMode = useCallback(
    (mode: SimulationMode) => {
      setSimulationMode(mode);
      if (mode === 'barbeiro_free') {
        repository.updateSubscriptionTier('barber-abolicao-inclusiva', 'free');
        setRepoVersion((v) => v + 1);
      } else if (mode === 'barbeiro_pro') {
        repository.updateSubscriptionTier('barber-abolicao-inclusiva', 'pro');
        setRepoVersion((v) => v + 1);
      }
    },
    [repository]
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
      />

      {currentRoute === '/' ? (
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
    </div>
  );
}
