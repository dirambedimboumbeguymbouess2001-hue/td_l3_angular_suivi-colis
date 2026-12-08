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
  recherche = signal('');
  colis = this.service.colis;

  colisFiltres = computed(() =>
    this.colis().filter((c) =>
      c.reference.toLowerCase().includes(this.recherche().toLowerCase()),
    ),
  );

  ngOnInit(): void {
    setTimeout(() => this.chargement.set(false), 1500);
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
}