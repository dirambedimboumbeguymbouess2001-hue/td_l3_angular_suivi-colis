import { Colis } from '../models/colis';

export const COLIS_DE_DEMO: Colis[] = [
  {
    id: 1,
    reference: 'CLS-001',
    destination: 'Libreville',
    poidsKg: 5,
    statut: 'livre',
    dateCreation: '2026-12-01',
  },
  {
    id: 2,
    reference: 'CLS-002',
    destination: 'Port-Gentil',
    poidsKg: 12.5,
    statut: 'en_transit',
    dateCreation: '2026-12-04',
  },
  {
    id: 3,
    reference: 'CLS-003',
    destination: 'Oyem',
    poidsKg: 8,
    statut: 'en_attente',
    dateCreation: '2026-12-06',
  },
  {
    id: 4,
    reference: 'CLS-004',
    destination: 'Franceville',
    poidsKg: 25,
    statut: 'perdu',
    dateCreation: '2026-11-28',
  },
];