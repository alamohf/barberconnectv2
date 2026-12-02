import { Barbearia, RaioFiltro } from '../types/barber';

export interface IOrdenacaoStrategy {
  sort(items: Barbearia[]): Barbearia[];
}

export class PrioridadeProStrategy implements IOrdenacaoStrategy {
  public sort(items: Barbearia[]): Barbearia[] {
    return [...items].sort((a, b) => {
      if (a.subscription_tier !== b.subscription_tier) {
        return a.subscription_tier === 'pro' ? -1 : 1;
      }
      return a.distancia_km - b.distancia_km;
    });
  }
}

export class DistanciaPuraStrategy implements IOrdenacaoStrategy {
  public sort(items: Barbearia[]): Barbearia[] {
    return [...items].sort((a, b) => a.distancia_km - b.distancia_km);
  }
}

export interface FiltrosBusca {
  raioKm: RaioFiltro;
  apenasBarbeiroSurdo: boolean;
  apenasLibras: boolean;
  apenasBancadaVisual: boolean;
  ordenarSoPorDistancia: boolean;
}

export class FiltroBarbeariaService {
  private readonly proStrategy = new PrioridadeProStrategy();
  private readonly distanceStrategy = new DistanciaPuraStrategy();

  public filtrarEOrdenar(items: Barbearia[], filtros: FiltrosBusca): Barbearia[] {
    const dentroDoRaio = items.filter((item) => item.distancia_km <= filtros.raioKm);

    const filtradas = dentroDoRaio.filter((item) => {
      if (filtros.apenasBarbeiroSurdo && !item.is_deaf_professional) return false;
      if (filtros.apenasLibras && !item.libras_support) return false;
      if (filtros.apenasBancadaVisual && !item.visual_menu_active) return false;
      return true;
    });

    const strategy: IOrdenacaoStrategy = filtros.ordenarSoPorDistancia
      ? this.distanceStrategy
      : this.proStrategy;

    return strategy.sort(filtradas);
  }
}
