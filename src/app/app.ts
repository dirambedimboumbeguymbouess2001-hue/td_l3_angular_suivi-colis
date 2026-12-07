import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Nom } from './nom/nom';
import { DateJour } from './date-jour/date-jour';
import { Classe } from './classe/classe';
import { ColisListe } from './colis/colis-liste/colis-liste';
import { ColisDetail } from './colis/colis-detail/colis-detail';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DatePipe, Nom, DateJour, Classe, ColisListe, ColisDetail],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  groupe = 'DIRAMBEDI MBOUMBE Guy M.';
  aujourdhui = new Date();
}