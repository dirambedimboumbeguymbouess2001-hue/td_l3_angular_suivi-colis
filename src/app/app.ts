import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ColisListe } from './colis/colis-liste/colis-liste';       // [1.3]
import { ColisDetail } from './colis/colis-detail/colis-detail';    // [1.3]

@Component({
  selector: 'app-root',
imports: [RouterOutlet, DatePipe, ColisListe, ColisDetail],   templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  groupe = 'Groupe ...';        // [1.2] remplace par le nom de ton groupe
  aujourdhui = new Date();      // [1.2] la date du jour, lue sur l'ordinateur
}