import { Colis } from '../models/colis';

// Correction 1 : un nombre
const poids: number = 10;

// Correction 2 : un statut valide
const colis: Colis = {
  id: 1,
  reference: 'CLS-002',
  destination: 'Oyem',
  poidsKg: 10,
  statut: 'livre',
  dateCreation: '2026-12-08',
};

// Correction 3 : vérifier que l'expéditeur existe
const nomExpediteur: string = colis.expediteur?.nom ?? 'Inconnu';