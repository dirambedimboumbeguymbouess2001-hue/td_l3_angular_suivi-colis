export interface Agence {
  id: number;
  nom: string;
  ville: string;
  adresse?: string; // facultatif
  telephone?: string; // facultatif
}