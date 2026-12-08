import { Injectable, computed, signal } from '@angular/core';
import { Colis } from '../models/colis';
import { COLIS_DE_DEMO } from './donnees-demo';
import { statutSuivant } from './statuts';

@Injectable({ providedIn: 'root' })
export class ColisService {
  private donnees = signal<Colis[]>(COLIS_DE_DEMO);

  readonly colis = this.donnees.asReadonly();
  readonly total = computed(() => this.donnees().length);

  ajouter(c: Colis): void {
    this.donnees.update((liste) => [...liste, c]);
  }

  retirer(id: number): void {
    this.donnees.update((liste) => liste.filter((c) => c.id !== id));
  }

  changerStatut(id: number): void {
    this.donnees.update((liste) =>
      liste.map((c) => (c.id === id ? { ...c, statut: statutSuivant(c.statut) } : c)),
    );
  }
}