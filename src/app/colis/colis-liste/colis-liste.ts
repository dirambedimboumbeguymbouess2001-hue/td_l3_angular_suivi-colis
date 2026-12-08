import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { Colis } from '../../models/colis';
import { ColisCarte } from '../colis-carte/colis-carte';
import { ColisService } from '../colis-service';

@Component({
  selector: 'app-colis-liste',
  imports: [ColisCarte],
  templateUrl: './colis-liste.html',
  styleUrl: './colis-liste.scss',
})
export class ColisListe implements OnInit {
  private service = inject(ColisService);

  chargement = signal(true);
  erreur = signal<string | null>(null);
  erreurAction = signal<string | null>(null);
  recherche = signal('');
  colis = this.service.colis;

  colisFiltres = computed(() =>
    this.colis().filter((c) =>
      c.reference.toLowerCase().includes(this.recherche().toLowerCase()),
    ),
  );

  ngOnInit(): void {
    this.charger();
  }

  charger(): void {
    this.chargement.set(true);
    this.erreur.set(null);
    this.service.lister().subscribe({
      next: () => this.chargement.set(false),
      error: (e: Error) => {
        this.erreur.set(e.message);
        this.chargement.set(false);
      },
    });
  }

  filtrer(e: Event): void {
    this.recherche.set((e.target as HTMLInputElement).value);
  }

  changerStatut(id: number): void {
    const colis = this.colis().find((c) => c.id === id);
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
      error: (e: Error) => this.erreurAction.set(e.message),
    });
  }
}