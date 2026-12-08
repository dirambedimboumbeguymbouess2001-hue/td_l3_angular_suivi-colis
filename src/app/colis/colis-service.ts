import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, retry, switchMap, tap, throwError } from 'rxjs';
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
    return this.http.get<Colis[]>(this.url).pipe(
      retry(1),
      catchError((e: HttpErrorResponse) => this.erreurLisible(e)),
      tap((liste) => this.donnees.set(liste)),
    );
  }

  rechercher(terme: string): Observable<Colis[]> {
    return this.http
      .get<Colis[]>(this.url, { params: { q: terme } })
      .pipe(catchError((e: HttpErrorResponse) => this.erreurLisible(e)));
  }

  obtenir(id: number): Observable<Colis> {
    return this.http
      .get<Colis>(`${this.url}/${id}`)
      .pipe(catchError((e: HttpErrorResponse) => this.erreurLisible(e)));
  }

  creer(colis: Omit<Colis, 'id'>): Observable<Colis[]> {
    return this.http.post<Colis>(this.url, colis).pipe(
      catchError((e: HttpErrorResponse) => this.erreurLisible(e)),
      switchMap(() => this.lister()),
    );
  }

  modifier(id: number, colis: Partial<Colis>): Observable<Colis[]> {
    return this.http.put<Colis>(`${this.url}/${id}`, colis).pipe(
      catchError((e: HttpErrorResponse) => this.erreurLisible(e)),
      switchMap(() => this.lister()),
    );
  }

  supprimer(id: number): Observable<Colis[]> {
    return this.http.delete<void>(`${this.url}/${id}`).pipe(
      catchError((e: HttpErrorResponse) => this.erreurLisible(e)),
      switchMap(() => this.lister()),
    );
  }

  changerStatut(colis: Colis): Observable<Colis[]> {
    return this.modifier(colis.id, { ...colis, statut: statutSuivant(colis.statut) });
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

  private erreurLisible(e: HttpErrorResponse): Observable<never> {
    const message =
      e.status === 0
        ? 'Pas de connexion au serveur. Vérifie ta connexion puis réessaie.'
        : e.status === 404
          ? 'Ressource introuvable.'
          : `Erreur ${e.status}`;
    return throwError(() => new Error(message));
  }
}