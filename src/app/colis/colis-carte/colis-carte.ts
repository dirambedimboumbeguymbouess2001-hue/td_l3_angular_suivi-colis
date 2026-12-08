import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Colis } from '../../models/colis';
import { Carte } from '../../shared/carte/carte';
import { ColisService } from '../colis-service';
import { COULEURS_STATUT, LIBELLES_STATUT } from '../statuts';

@Component({
  selector: 'app-colis-carte',
  imports: [CurrencyPipe, DatePipe, DecimalPipe, RouterLink, Carte],
  templateUrl: './colis-carte.html',
  styleUrl: './colis-carte.scss',
})
export class ColisCarte {
  private service = inject(ColisService);

  readonly libelles = LIBELLES_STATUT;
  readonly couleurs = COULEURS_STATUT;

  colis = input.required<Colis>();
  changerStatut = output<number>();
  supprimer = output<number>();

  tarif = computed(() => this.service.calculerTarif(this.colis()));

  onChangerStatut(): void {
    this.changerStatut.emit(this.colis().id);
  }

  onSupprimer(): void {
    this.supprimer.emit(this.colis().id);
  }
}