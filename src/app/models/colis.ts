export interface Personne {
  nom: string;
  telephone: string;
}

export interface Etape {
  ville: string;
  date: string;
}

export interface Colis {
  id: number;
  reference: string;
  destination: string;
  poidsKg: number;
  statut: 'en_attente' | 'en_transit' | 'livre' | 'perdu';
  dateCreation: string;
  expediteur?: Personne;   // [1.5] facultatif
  telephone?: string;      // [1.5] facultatif, servira au formulaire (séance 7)
  etapes?: Etape[];        // [1.5] facultatif, servira au formulaire (séance 7)
}