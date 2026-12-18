import {
  AcabamentoPezinho,
  AlturaTopo,
  BarbaOpcao,
  CalculoCorteResultado,
  EstiloTopo,
  PenteLaterais,
  VisualCutSelection,
} from '../types/barber';

export interface OpcaoVisualMeta<T extends string> {
  id: T;
  titulo: string;
  subtitulo: string;
  preco: number;
  tempoMin: number;
  fotoUrl?: string;
}

export const ESTILOS_TOPO: OpcaoVisualMeta<EstiloTopo>[] = [
  {
    id: 'social',
    titulo: 'Social (Tesoura)',
    subtitulo: 'Clássico alinhado na tesoura e pente',
    preco: 35,
    tempoMin: 30,
    fotoUrl: '/src/assets/images/haircut_social_tesoura_1797557249708.jpg',
  },
  {
    id: 'degrade',
    titulo: 'Degradê / Fade',
    subtitulo: 'Transição gradual limpa nas laterais',
    preco: 45,
    tempoMin: 40,
    fotoUrl: '/src/assets/images/haircut_degrade_fade_1797557248957.jpg',
  },
  {
    id: 'militar',
    titulo: 'Militar / Máquina',
    subtitulo: 'Corte prático uniforme na máquina',
    preco: 30,
    tempoMin: 20,
    fotoUrl: '/src/assets/images/haircut_militar_buzz_1797557251072.jpg',
  },
  {
    id: 'surfista',
    titulo: 'Surfista / Repicado',
    subtitulo: 'Volume natural com pontas desconectadas',
    preco: 40,
    tempoMin: 35,
    fotoUrl: '/src/assets/images/haircut_surfista_wavy_1797557250469.jpg',
  },
];

export const ALTURAS_TOPO: OpcaoVisualMeta<AlturaTopo>[] = [
  { id: 'baixo', titulo: 'Baixo', subtitulo: 'Bem curto e prático', preco: 0, tempoMin: 0 },
  { id: 'medio', titulo: 'Médio', subtitulo: 'Equilíbrio para pentear', preco: 0, tempoMin: 0 },
  { id: 'alto', titulo: 'Alto', subtitulo: 'Volume preservado no topo', preco: 5, tempoMin: 5 },
];

export const PENTES_LATERAIS: OpcaoVisualMeta<PenteLaterais>[] = [
  { id: 'pente0', titulo: 'Pente 0 / Navalhado', subtitulo: 'Rente à pele (zero)', preco: 5, tempoMin: 5 },
  { id: 'pente1', titulo: 'Pente 1 (3 mm)', subtitulo: 'Curto marcado', preco: 0, tempoMin: 0 },
  { id: 'pente2', titulo: 'Pente 2 (6 mm)', subtitulo: 'Médio confortável', preco: 0, tempoMin: 0 },
  { id: 'pente3', titulo: 'Pente 3 (9 mm)', subtitulo: 'Mais cheio nas laterais', preco: 0, tempoMin: 0 },
];

export const ACABAMENTOS_PEZINHO: OpcaoVisualMeta<AcabamentoPezinho>[] = [
  { id: 'natural', titulo: 'Natural', subtitulo: 'Contorno suave sem marcar', preco: 0, tempoMin: 0 },
  { id: 'marcado', titulo: 'Marcado / Quadrado', subtitulo: 'Linhas retas na navalha', preco: 5, tempoMin: 5 },
  { id: 'disfarcado', titulo: 'Disfarçado', subtitulo: 'Leve degradê na nuca', preco: 5, tempoMin: 5 },
];

export const BARBA_OPCOES: OpcaoVisualMeta<BarbaOpcao>[] = [
  { id: 'sem_barba', titulo: 'Sem Barba', subtitulo: 'Apenas cabelo desta vez', preco: 0, tempoMin: 0 },
  { id: 'aparar', titulo: 'Aparar / Alinhar', subtitulo: 'Acerto de altura e contorno', preco: 20, tempoMin: 15 },
  { id: 'barba_completa', titulo: 'Barba Completa / Terapia', subtitulo: 'Toalha quente, navalha e hidratação', preco: 35, tempoMin: 25 },
];

export const SOBRANCELHA_EXTRA = {
  titulo: 'Sobrancelha',
  subtitulo: 'Limpeza e alinhamento na navalha/pinça',
  preco: 15,
  tempoMin: 10,
};

export class CalculadoraCorteService {
  public static calcular(selection: VisualCutSelection): CalculoCorteResultado {
    const estilo = ESTILOS_TOPO.find((e) => e.id === selection.estiloTopo) ?? ESTILOS_TOPO[0];
    const altura = ALTURAS_TOPO.find((a) => a.id === selection.alturaTopo) ?? ALTURAS_TOPO[1];
    const pente = PENTES_LATERAIS.find((p) => p.id === selection.penteLaterais) ?? PENTES_LATERAIS[1];
    const pezinho =
      ACABAMENTOS_PEZINHO.find((a) => a.id === selection.acabamentoPezinho) ?? ACABAMENTOS_PEZINHO[0];
    const barba = BARBA_OPCOES.find((b) => b.id === selection.barba) ?? BARBA_OPCOES[0];

    const itensDetalhados: CalculoCorteResultado['itensDetalhados'] = [
      {
        categoria: 'Topo e Estilo',
        rotulo: `${estilo.titulo} · Altura ${altura.titulo}`,
        precoAdicional: estilo.preco + altura.preco,
        tempoAdicionalMin: estilo.tempoMin + altura.tempoMin,
      },
      {
        categoria: 'Laterais',
        rotulo: pente.titulo,
        precoAdicional: pente.preco,
        tempoAdicionalMin: pente.tempoMin,
      },
      {
        categoria: 'Acabamento (Pezinho)',
        rotulo: pezinho.titulo,
        precoAdicional: pezinho.preco,
        tempoAdicionalMin: pezinho.tempoMin,
      },
      {
        categoria: 'Barba',
        rotulo: barba.titulo,
        precoAdicional: barba.preco,
        tempoAdicionalMin: barba.tempoMin,
      },
    ];

    if (selection.sobrancelha) {
      itensDetalhados.push({
        categoria: 'Extra',
        rotulo: SOBRANCELHA_EXTRA.titulo,
        precoAdicional: SOBRANCELHA_EXTRA.preco,
        tempoAdicionalMin: SOBRANCELHA_EXTRA.tempoMin,
      });
    }

    const valorTotal = itensDetalhados.reduce((acc, item) => acc + item.precoAdicional, 0);
    const tempoEstimadoMin = itensDetalhados.reduce((acc, item) => acc + item.tempoAdicionalMin, 0);

    return {
      valorTotal,
      tempoEstimadoMin,
      itensDetalhados,
    };
  }

  public static formatarMoeda(valor: number): string {
    return `R$ ${valor.toFixed(2).replace('.', ',')}`;
  }
}
