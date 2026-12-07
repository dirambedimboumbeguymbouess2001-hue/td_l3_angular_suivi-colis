import { Colis } from '../models/colis';

export function calculerTarif(colis: Colis): number {
  let base: number;

  if (colis.destination === 'Libreville') {
    base = 1000;
  } else if (colis.destination === 'Port-Gentil') {
    base = 2000;
  } else {
    base = 2500;
  }

  const prixParKg = colis.poidsKg > 20 ? 400 : 300;

  return base + colis.poidsKg * prixParKg;
}