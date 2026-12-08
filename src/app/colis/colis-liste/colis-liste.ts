import { Component, OnInit, computed, inject, signal } from '@angular/core';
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
  recherche = signal('');
  colis = this.service.colis;

  colisFiltres = computed(() =>
    this.colis().filter((c) =>
      c.reference.toLowerCase().includes(this.recherche().toLowerCase()),
    ),
  );

  ngOnInit(): void {
    this.service.lister().subscribe({
      next: () => this.chargement.set(false),
      error: () => {
        this.erreur.set('Impossible de charger les colis. Le serveur est-il lancé ?');
        this.chargement.set(false);
      },
    });
  }

  filtrer(e: Event): void {
    this.recherche.set((e.target as HTMLInputElement).value);
  }

  changerStatut(id: number): void {
    this.service.changerStatut(id);
  }

  retirer(id: number): void {
    this.service.retirer(id);
  }

  ajouterColisTest(): void {
    const id = Date.now();
    this.service.ajouter({
      id,
      reference: `CLS-${String(id % 1000).padStart(3, '0')}`,
      destination: 'Lambaréné',
      poidsKg: 3,
      statut: 'en_attente',
      dateCreation: new Date().toISOString().slice(0, 10),
    });
  }
}