import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, signal } from '@angular/core';
import { Colis } from '../../models/colis';

const DONNEES: Colis[] = [
  {
    id: 1,
    reference: 'CLS-001',
    destination: 'Libreville',
    poidsKg: 5,
    statut: 'livre',
    dateCreation: '2026-12-01',
  },
  {
    id: 2,
    reference: 'CLS-002',
    destination: 'Port-Gentil',
    poidsKg: 12.5,
    statut: 'en_transit',
    dateCreation: '2026-12-04',
  },
  {
    id: 3,
    reference: 'CLS-003',
    destination: 'Oyem',
    poidsKg: 8,
    statut: 'en_attente',
    dateCreation: '2026-12-06',
  },
  {
    id: 4,
    reference: 'CLS-004',
    destination: 'Franceville',
    poidsKg: 25,
    statut: 'perdu',
    dateCreation: '2026-11-28',
  },
];

@Component({
  selector: 'app-colis-liste',
    imports: [DatePipe, DecimalPipe],
  templateUrl: './colis-liste.html',
  styleUrl: './colis-liste.scss',
})
export class ColisListe implements OnInit {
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
      this.colis.set(DONNEES);
      this.chargement.set(false);
    }, 1500);
  }

  filtrer(e: Event): void {
    const valeur = (e.target as HTMLInputElement).value;
    this.recherche.set(valeur);
  }

  changerStatut(id: number): void {
    const ordre: Colis['statut'][] = ['en_attente', 'en_transit', 'livre', 'perdu'];

    this.colis.update((liste) =>
      liste.map((c) => {
        if (c.id !== id) {
          return c;
        }
        const suivant = ordre[(ordre.indexOf(c.statut) + 1) % ordre.length];
        return { ...c, statut: suivant };
      }),
    );
  }
}