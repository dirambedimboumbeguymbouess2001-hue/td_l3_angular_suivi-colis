import { Colis } from '../models/colis';

// Erreur 1 : un texte dans une variable de type nombre
const poids: number = 'dix';

// Erreur 2 : un statut qui n'existe pas
const colis: Colis = {
  id: 1,
  reference: 'CLS-002',
  destination: 'Oyem',
  poidsKg: 10,
  statut: 'livré',
  dateCreation: '2026-12-08',
};

// Erreur 3 : utiliser un champ facultatif sans vérifier
const nomExpediteur: string = colis.expediteur.nom;