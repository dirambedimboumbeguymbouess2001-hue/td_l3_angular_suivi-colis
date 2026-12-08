import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Classe } from './classe/classe';
import { ColisService } from './colis/colis-service';
import { DateJour } from './date-jour/date-jour';
import { Nom } from './nom/nom';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, DatePipe, Nom, DateJour, Classe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private service = inject(ColisService);
  total = this.service.total;

  groupe = 'DIRAMBEDI MBOUMBE Guy M.';
  aujourdhui = new Date();
}