import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, signal } from '@angular/core';
import { Colis } from '../../models/colis';
import { COLIS_DE_DEMO } from '../donnees-demo';
import { COULEURS_STATUT, LIBELLES_STATUT, statutSuivant } from '../statuts';

@Component({
  selector: 'app-colis-liste',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './colis-liste.html',
  styleUrl: './colis-liste.scss',
})
export class ColisListe implements OnInit {
  readonly libelles = LIBELLES_STATUT;
  readonly couleurs = COULEURS_STATUT;

  chargement = signal(true);
  colis = signal<Colis[]>([]);
  recherche = signal('');

  colisFiltres = computed(() =>
    this.colis().filter((c) =>
      c.reference.toLowerCase().includes(this.recherche().toLowerCase()),
    ),
  );

  ngOnInit(): void {
    setTimeout(() => {
      this.colis.set(COLIS_DE_DEMO);
      this.chargement.set(false);
    }, 1500);
  }

  filtrer(e: Event): void {
    this.recherche.set((e.target as HTMLInputElement).value);
  }

  changerStatut(id: number): void {
    this.colis.update((liste) =>
      liste.map((c) => (c.id === id ? { ...c, statut: statutSuivant(c.statut) } : c)),
    );
  }
}