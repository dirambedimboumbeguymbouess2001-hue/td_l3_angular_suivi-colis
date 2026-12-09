import { JsonPipe } from '@angular/common';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Colis, Etape } from '../../models/colis';
import { telephoneGabonais } from '../../validators/telephone';
import { ColisService } from '../colis-service';
import { LIBELLES_STATUT, ORDRE_STATUTS } from '../statuts';

type EtapeForm = FormGroup<{
  ville: FormControl<string>;
  date: FormControl<string>;
}>;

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

  etapes = this.fb.array<EtapeForm>([]);

  form = this.fb.group({
    reference: ['', [Validators.required, Validators.pattern(/^CLS-/)]],
    destination: ['', Validators.required],
    poidsKg: [0, [Validators.required, Validators.min(0.1)]],
    statut: ['en_attente' as Colis['statut']],
    expediteur: this.fb.group({
      nom: [''],
      telephone: ['', telephoneGabonais],
    }),
    etapes: this.etapes,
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
        this.etapes.clear();
        colis.etapes?.forEach((etape) => this.etapes.push(this.nouvelleEtape(etape)));
        this.chargement.set(false);
      },
      error: (e: Error) => {
        this.erreur.set(e.message);
        this.chargement.set(false);
      },
    });
  }

  nouvelleEtape(etape?: Etape): EtapeForm {
    return this.fb.group({
      ville: [etape?.ville ?? '', Validators.required],
      date: [etape?.date ?? ''],
    });
  }

  ajouterEtape(): void {
    this.etapes.push(this.nouvelleEtape());
  }

  retirerEtape(index: number): void {
    this.etapes.removeAt(index);
  }

  messageErreur(controle: AbstractControl): string | null {
    if (!controle.touched || controle.valid) {
      return null;
    }
    if (controle.hasError('required')) {
      return 'Ce champ est obligatoire.';
    }
    if (controle.hasError('pattern')) {
      return 'La référence doit commencer par CLS-.';
    }
    if (controle.hasError('min')) {
      return "Le poids doit être d'au moins 0,1 kg.";
    }
    if (controle.hasError('telephoneGabonais')) {
      return 'Numéro invalide : 9 chiffres, commençant par 06 ou 07.';
    }
    return null;
  }
}