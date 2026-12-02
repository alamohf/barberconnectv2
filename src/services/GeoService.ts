export interface Coordinates {
  lat: number;
  lng: number;
}

export const MOSSORO_CENTER: Coordinates = {
  lat: -5.1875,
  lng: -37.3441,
};

export class GeoService {
  private static readonly EARTH_RADIUS_KM = 6371;

  public static calculateDistanceKm(origin: Coordinates, target: Coordinates): number {
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const dLat = toRad(target.lat - origin.lat);
    const dLng = toRad(target.lng - origin.lng);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(origin.lat)) *
        Math.cos(toRad(target.lat)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = this.EARTH_RADIUS_KM * c;

    return Math.round(distance * 10) / 10;
  }

  public static formatDistance(km: number): string {
    return `${km.toFixed(1).replace('.', ',')} km`;
  }
}
