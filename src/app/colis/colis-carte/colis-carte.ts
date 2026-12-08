import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Colis } from '../../models/colis';
import { Carte } from '../../shared/carte/carte';
import { COULEURS_STATUT, LIBELLES_STATUT } from '../statuts';

@Component({
  selector: 'app-colis-carte',
  imports: [DatePipe, DecimalPipe, Carte],
  templateUrl: './colis-carte.html',
  styleUrl: './colis-carte.scss',
})
export class ColisCarte {
  readonly libelles = LIBELLES_STATUT;
  readonly couleurs = COULEURS_STATUT;

  colis = input.required<Colis>();
  changerStatut = output<number>();
  supprimer = output<number>();

  onChangerStatut(): void {
    this.changerStatut.emit(this.colis().id);
  }

  onSupprimer(): void {
    this.supprimer.emit(this.colis().id);
  }
}