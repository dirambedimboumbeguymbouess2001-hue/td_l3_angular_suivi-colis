import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  EMPTY,
  Observable,
  catchError,
  debounceTime,
  distinctUntilChanged,
  switchMap,
} from 'rxjs';
import { Colis } from '../../models/colis';
import { ColisCarte } from '../colis-carte/colis-carte';
import { ColisService } from '../colis-service';

@Component({
  selector: 'app-colis-liste',
  imports: [ColisCarte, ReactiveFormsModule],
  templateUrl: './colis-liste.html',
  styleUrl: './colis-liste.scss',
})
export class ColisListe implements OnInit {
  private service = inject(ColisService);
  private destroyRef = inject(DestroyRef);

  chargement = signal(true);
  erreur = signal<string | null>(null);
  erreurAction = signal<string | null>(null);
  recherche = new FormControl('', { nonNullable: true });
  resultats = signal<Colis[]>([]);

  ngOnInit(): void {
    this.charger();

    this.recherche.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((terme) => {
          this.erreurAction.set(null);
          return this.service.rechercher(terme).pipe(
            catchError((e: Error) => {
              this.erreurAction.set(e.message);
              return EMPTY;
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((liste) => this.resultats.set(liste));
  }

  charger(): void {
    this.chargement.set(true);
    this.erreur.set(null);
    this.service.lister().subscribe({
      next: (liste) => {
        this.chargement.set(false);
        this.afficher(liste);
      },
      error: (e: Error) => {
        this.erreur.set(e.message);
        this.chargement.set(false);
      },
    });
  }

  changerStatut(id: number): void {
    const colis = this.resultats().find((c) => c.id === id);
    if (colis) {
      this.executer(this.service.changerStatut(colis));
    }
  }

  retirer(id: number): void {
    this.executer(this.service.supprimer(id));
  }

  ajouterColisTest(): void {
    this.executer(
      this.service.creer({
        reference: `CLS-${String(Date.now() % 1000).padStart(3, '0')}`,
        destination: 'Lambaréné',
        poidsKg: 3,
        statut: 'en_attente',
        dateCreation: new Date().toISOString().slice(0, 10),
      }),
    );
  }

  private executer(operation: Observable<Colis[]>): void {
    this.erreurAction.set(null);
    operation.subscribe({
      next: (liste) => this.afficher(liste),
      error: (e: Error) => this.erreurAction.set(e.message),
    });
  }

  private afficher(listeComplete: Colis[]): void {
    const terme = this.recherche.value;
    if (terme === '') {
      this.resultats.set(listeComplete);
    } else {
      this.service.rechercher(terme).subscribe({
        next: (liste) => this.resultats.set(liste),
        error: (e: Error) => this.erreurAction.set(e.message),
      });
    }
  }
}