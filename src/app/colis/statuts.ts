import { Colis } from '../models/colis';

export type Statut = Colis['statut'];

export const ORDRE_STATUTS: Statut[] = ['en_attente', 'en_transit', 'livre', 'perdu'];

export const LIBELLES_STATUT: Record<Statut, string> = {
  en_attente: 'En attente',
  en_transit: 'En transit',
  livre: 'Livré',
  perdu: 'Perdu',
};

export const COULEURS_STATUT: Record<Statut, string> = {
  en_attente: 'gris',
  en_transit: 'orange',
  livre: 'vert',
  perdu: 'rouge',
};

export function statutSuivant(statut: Statut): Statut {
  const position = ORDRE_STATUTS.indexOf(statut);
  return ORDRE_STATUTS[(position + 1) % ORDRE_STATUTS.length];
}