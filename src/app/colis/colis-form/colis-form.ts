import { JsonPipe } from '@angular/common';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Colis } from '../../models/colis';
import { ColisService } from '../colis-service';
import { LIBELLES_STATUT, ORDRE_STATUTS } from '../statuts';

@Component({
  selector: 'app-colis-form',
  imports: [JsonPipe, ReactiveFormsModule, RouterLink],
  templateUrl: './colis-form.html',
  styleUrl: './colis-form.scss',
})
export class ColisForm implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private service = inject(ColisService);

  readonly statuts = ORDRE_STATUTS;
  readonly libelles = LIBELLES_STATUT;

  id = input<string>();
  estModification = computed(() => this.id() !== undefined);

  chargement = signal(false);
  erreur = signal<string | null>(null);

  form = this.fb.group({
    reference: [''],
    destination: [''],
    poidsKg: [0],
    statut: ['en_attente' as Colis['statut']],
    expediteur: this.fb.group({
      nom: [''],
      telephone: [''],
    }),
  });

  ngOnInit(): void {
    if (this.estModification()) {
      this.charger();
    }
  }

  charger(): void {
    this.chargement.set(true);
    this.erreur.set(null);
    this.service.obtenir(Number(this.id())).subscribe({
      next: (colis) => {
        this.form.patchValue(colis);
        this.chargement.set(false);
      },
      error: (e: Error) => {
        this.erreur.set(e.message);
        this.chargement.set(false);
      },
    });
  }
}