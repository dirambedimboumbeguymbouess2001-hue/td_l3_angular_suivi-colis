import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Colis } from '../models/colis';
import { statutSuivant } from './statuts';

@Injectable({ providedIn: 'root' })
export class ColisService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/colis';

  private donnees = signal<Colis[]>([]);

  readonly colis = this.donnees.asReadonly();
  readonly total = computed(() => this.donnees().length);

  lister(): Observable<Colis[]> {
    return this.http.get<Colis[]>(this.url).pipe(tap((liste) => this.donnees.set(liste)));
  }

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

  calculerTarif(colis: Colis): number {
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
}