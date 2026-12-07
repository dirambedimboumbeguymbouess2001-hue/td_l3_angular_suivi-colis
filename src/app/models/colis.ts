import { Client } from './client';

export interface Colis {
  id: number;
  reference: string;
  destination: string;
  poidsKg: number;
  statut: 'en_attente' | 'en_transit' | 'livre' | 'perdu';
  dateCreation: string;
  expediteur?: Client; // facultatif
}