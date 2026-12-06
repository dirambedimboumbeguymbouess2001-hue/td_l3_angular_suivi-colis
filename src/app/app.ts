import { Nom } from './nom/nom';
import { DateJour } from './date-jour/date-jour';
import { Classe } from './classe/classe';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Nom, DateJour, Classe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('suivi-colis');
}
