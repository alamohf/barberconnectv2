export type SimulationMode = 'cliente' | 'barbeiro_free' | 'barbeiro_pro';

export type SubscriptionTier = 'free' | 'pro';

export type RaioFiltro = 5 | 10 | 20;

export interface ServicoBarbearia {
  id: string;
  nome: string;
  preco: number;
  duracao_min: number;
}

export interface Barbearia {
  id: string;
  nome: string;
  profissional: string;
  endereco: string;
  bairro: string;
  cidade: string;
  lat: number;
  lng: number;
  is_deaf_professional: boolean;
  libras_support: boolean;
  visual_menu_active: boolean;
  subscription_tier: SubscriptionTier;
  distancia_km: number;
  preco_base: number;
  whatsapp: string;
  horario_funcionamento: string;
  avaliacao: number;
  bio: string;
  servicos: ServicoBarbearia[];
}

export interface Agendamento {
  id: string;
  barbearia_id: string;
  barbearia_nome: string;
  cliente_nome: string;
  data: string;
  horario: string;
  servico: string;
  preco: number;
  criado_em: string;
}

export type EstiloTopo = 'social' | 'degrade' | 'militar' | 'surfista';
export type AlturaTopo = 'baixo' | 'medio' | 'alto';
export type PenteLaterais = 'pente0' | 'pente1' | 'pente2' | 'pente3';
export type AcabamentoPezinho = 'natural' | 'marcado' | 'disfarcado';
export type BarbaOpcao = 'sem_barba' | 'aparar' | 'barba_completa';

export interface VisualCutSelection {
  estiloTopo: EstiloTopo;
  alturaTopo: AlturaTopo;
  penteLaterais: PenteLaterais;
  acabamentoPezinho: AcabamentoPezinho;
  barba: BarbaOpcao;
  sobrancelha: boolean;
}

export interface CalculoCorteResultado {
  valorTotal: number;
  tempoEstimadoMin: number;
  itensDetalhados: {
    categoria: string;
    rotulo: string;
    precoAdicional: number;
    tempoAdicionalMin: number;
  }[];
}
