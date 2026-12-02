import { Barbearia, SubscriptionTier } from '../types/barber';
import { Coordinates, GeoService, MOSSORO_CENTER } from '../services/GeoService';

export interface IBarbeariaRepository {
  getAll(userLocation?: Coordinates): Barbearia[];
  getById(id: string, userLocation?: Coordinates): Barbearia | undefined;
  updateSubscriptionTier(id: string, tier: SubscriptionTier): void;
}

const SEED_BARBEARIAS: Omit<Barbearia, 'distancia_km'>[] = [
  {
    id: 'barber-navalha-centro',
    nome: 'Navalha do Centro',
    profissional: 'Carlos Henrique',
    endereco: 'Rua Coronel Gurgel, 412',
    bairro: 'Centro',
    cidade: 'Mossoró/RN',
    lat: -5.1805,
    lng: -37.33705,
    is_deaf_professional: false,
    libras_support: true,
    visual_menu_active: false,
    subscription_tier: 'free',
    preco_base: 30,
    whatsapp: '5584999112201',
    horario_funcionamento: 'Seg a Sáb · 08h às 19h',
    avaliacao: 4.7,
    bio: 'Barbearia tradicional no coração de Mossoró com equipe treinada para atendimento básico em Libras.',
    servicos: [
      { id: 's1', nome: 'Corte Social ou Máquina', preco: 30, duracao_min: 30 },
      { id: 's2', nome: 'Corte + Barba Tradicional', preco: 50, duracao_min: 45 },
      { id: 's3', nome: 'Acabamento e Sobrancelha', preco: 18, duracao_min: 15 },
    ],
  },
  {
    id: 'barber-silencio-estilo',
    nome: 'Studio Silêncio & Estilo',
    profissional: 'Mateus Oliveira (Surdo)',
    endereco: 'Av. João da Escóssia, 890',
    bairro: 'Nova Betânia',
    cidade: 'Mossoró/RN',
    lat: -5.2035,
    lng: -37.3281,
    is_deaf_professional: true,
    libras_support: true,
    visual_menu_active: true,
    subscription_tier: 'pro',
    preco_base: 40,
    whatsapp: '5584999223302',
    horario_funcionamento: 'Ter a Sáb · 09h às 20h',
    avaliacao: 4.9,
    bio: 'Barbeiro surdo especialista em degradê e visagismo. Atendimento fluido em Libras e pela Bancada Visual na cadeira.',
    servicos: [
      { id: 's1', nome: 'Degradê / Fade na Régua', preco: 45, duracao_min: 40 },
      { id: 's2', nome: 'Corte + Barba Terapia', preco: 75, duracao_min: 60 },
      { id: 's3', nome: 'Atendimento Bancada Visual', preco: 40, duracao_min: 35 },
    ],
  },
  {
    id: 'barber-abolicao-inclusiva',
    nome: 'Barbearia Abolição Inclusiva',
    profissional: 'Tiago Fernandes (Surdo)',
    endereco: 'Rua Raimundo Leão de Moura, 215',
    bairro: 'Abolição II',
    cidade: 'Mossoró/RN',
    lat: -5.166,
    lng: -37.3659,
    is_deaf_professional: true,
    libras_support: false,
    visual_menu_active: true,
    subscription_tier: 'free',
    preco_base: 32,
    whatsapp: '5584999334403',
    horario_funcionamento: 'Seg a Sáb · 08h30 às 18h30',
    avaliacao: 4.8,
    bio: 'Atendimento visual direto pelo tablet na bancada, eliminando qualquer barreira para clientes ouvintes ou surdos.',
    servicos: [
      { id: 's1', nome: 'Corte Máquina & Tesoura', preco: 32, duracao_min: 30 },
      { id: 's2', nome: 'Aparar e Alinhar Barba', preco: 22, duracao_min: 20 },
    ],
  },
  {
    id: 'barber-maos-de-ouro',
    nome: 'Barbearia Mãos de Ouro',
    profissional: 'Rafael Rocha (Surdo)',
    endereco: 'Av. Presidente Dutra, 1540',
    bairro: 'Alto de São Manoel',
    cidade: 'Mossoró/RN',
    lat: -5.1607,
    lng: -37.3173,
    is_deaf_professional: true,
    libras_support: true,
    visual_menu_active: true,
    subscription_tier: 'pro',
    preco_base: 38,
    whatsapp: '5584999445504',
    horario_funcionamento: 'Seg a Sáb · 09h às 21h',
    avaliacao: 5.0,
    bio: 'Referência regional em acessibilidade bilateral. Comunicação em Libras e menu visual em alto contraste na cadeira.',
    servicos: [
      { id: 's1', nome: 'Corte Personalizado Visual', preco: 38, duracao_min: 35 },
      { id: 's2', nome: 'Degradê + Navalhado + Barba', preco: 68, duracao_min: 55 },
      { id: 's3', nome: 'Sobrancelha & Acabamento', preco: 15, duracao_min: 15 },
    ],
  },
  {
    id: 'barber-corte-sinal',
    nome: 'Corte & Sinal Mossoró',
    profissional: 'Lucas Bezerra',
    endereco: 'Rua Delfim Moreira, 630',
    bairro: 'Paredões',
    cidade: 'Mossoró/RN',
    lat: -5.2305,
    lng: -37.3861,
    is_deaf_professional: false,
    libras_support: true,
    visual_menu_active: true,
    subscription_tier: 'pro',
    preco_base: 35,
    whatsapp: '5584999556605',
    horario_funcionamento: 'Ter a Dom · 09h às 19h',
    avaliacao: 4.9,
    bio: 'Barbearia certificada com intérpretes e barbeiros fluentes em Libras, além de cardápio tátil e visual completo.',
    servicos: [
      { id: 's1', nome: 'Corte Social Clássico', preco: 35, duracao_min: 30 },
      { id: 's2', nome: 'Barba Completa com Toalha Quente', preco: 35, duracao_min: 25 },
      { id: 's3', nome: 'Combo Completo Visual', preco: 65, duracao_min: 50 },
    ],
  },
  {
    id: 'barber-nova-betania',
    nome: 'Barbearia Doze Anos',
    profissional: 'Eduardo Silva',
    endereco: 'Rua Melo Franco, 108',
    bairro: 'Doze Anos',
    cidade: 'Mossoró/RN',
    lat: -5.1325,
    lng: -37.2901,
    is_deaf_professional: false,
    libras_support: true,
    visual_menu_active: false,
    subscription_tier: 'free',
    preco_base: 28,
    whatsapp: '5584999667706',
    horario_funcionamento: 'Seg a Sáb · 08h às 18h',
    avaliacao: 4.5,
    bio: 'Espaço acolhedor com atendimento sinalizado em Libras para cortes clássicos e barba alinhada.',
    servicos: [
      { id: 's1', nome: 'Corte Militar / Social', preco: 28, duracao_min: 25 },
      { id: 's2', nome: 'Corte + Sobrancelha', preco: 38, duracao_min: 35 },
    ],
  },
  {
    id: 'barber-dominio-visual',
    nome: 'Domínio Visual Barber',
    profissional: 'Gabriel Nogueira (Surdo)',
    endereco: 'Av. Rio Branco, 2240',
    bairro: 'Santo Antônio',
    cidade: 'Mossoró/RN',
    lat: -5.2605,
    lng: -37.2721,
    is_deaf_professional: true,
    libras_support: true,
    visual_menu_active: true,
    subscription_tier: 'pro',
    preco_base: 42,
    whatsapp: '5584999778807',
    horario_funcionamento: 'Seg a Sáb · 09h às 20h',
    avaliacao: 4.9,
    bio: 'Liderada por barbeiro surdo com 8 anos de experiência. Bancada interativa que garante zero ruído na definição do estilo.',
    servicos: [
      { id: 's1', nome: 'Degradê / Surfista Visual', preco: 42, duracao_min: 40 },
      { id: 's2', nome: 'Pacote Corte + Barba + Sobrancelha', preco: 78, duracao_min: 60 },
    ],
  },
];

export class MockBarbeariaRepository implements IBarbeariaRepository {
  private items: Omit<Barbearia, 'distancia_km'>[];

  constructor() {
    this.items = SEED_BARBEARIAS.map((item) => ({
      ...item,
      servicos: [...item.servicos],
    }));
  }

  public getAll(userLocation: Coordinates = MOSSORO_CENTER): Barbearia[] {
    return this.items.map((item) => ({
      ...item,
      distancia_km: GeoService.calculateDistanceKm(userLocation, {
        lat: item.lat,
        lng: item.lng,
      }),
    }));
  }

  public getById(id: string, userLocation: Coordinates = MOSSORO_CENTER): Barbearia | undefined {
    const found = this.items.find((item) => item.id === id);
    if (!found) return undefined;

    return {
      ...found,
      distancia_km: GeoService.calculateDistanceKm(userLocation, {
        lat: found.lat,
        lng: found.lng,
      }),
    };
  }

  public updateSubscriptionTier(id: string, tier: SubscriptionTier): void {
    this.items = this.items.map((item) =>
      item.id === id
        ? {
            ...item,
            subscription_tier: tier,
            visual_menu_active: tier === 'pro' ? true : item.visual_menu_active,
          }
        : item
    );
  }
}
