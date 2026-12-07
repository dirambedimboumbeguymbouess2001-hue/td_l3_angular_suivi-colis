import { Colis } from '../../models/colis';
import { calculerTarif } from '../tarif';
import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-colis-liste',
  styleUrl: './colis-liste.scss',
  templateUrl: './colis-liste.html',
})
export class ColisListe {   colisTest: Colis = {
    id: 1,
    reference: 'CLS-001',
    destination: 'Port-Gentil',
    poidsKg: 10,
    statut: 'en_attente',
    dateCreation: '2026-12-08',
  };

  tarifTest = calculerTarif(this.colisTest);}
