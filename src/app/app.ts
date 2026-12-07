import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Nom } from './nom/nom';
import { DateJour } from './date-jour/date-jour';
import { Classe } from './classe/classe';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DatePipe, Nom, DateJour, Classe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  groupe = 'DIRAMBEDI MBOUMBE Guy M.';
  aujourdhui = new Date();
}