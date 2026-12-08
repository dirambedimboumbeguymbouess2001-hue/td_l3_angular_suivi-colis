import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Colis } from '../../models/colis';
import { ColisService } from '../colis-service';
import { COULEURS_STATUT, LIBELLES_STATUT } from '../statuts';

@Component({
  selector: 'app-colis-detail',
  imports: [CurrencyPipe, DatePipe, DecimalPipe, RouterLink],
  templateUrl: './colis-detail.html',
  styleUrl: './colis-detail.scss',
})
export class ColisDetail implements OnInit {
  private service = inject(ColisService);

  readonly libelles = LIBELLES_STATUT;
  readonly couleurs = COULEURS_STATUT;

  id = input.required<string>();
  colis = signal<Colis | null>(null);
  chargement = signal(true);
  erreur = signal<string | null>(null);

  tarif = computed(() => {
    const c = this.colis();
    return c ? this.service.calculerTarif(c) : 0;
  });

  ngOnInit(): void {
    this.charger();
  }

  charger(): void {
    this.chargement.set(true);
    this.erreur.set(null);
    this.service.obtenir(Number(this.id())).subscribe({
      next: (c) => {
        this.colis.set(c);
        this.chargement.set(false);
      },
      error: (e: Error) => {
        this.erreur.set(e.message);
        this.chargement.set(false);
      },
    });
  }
}