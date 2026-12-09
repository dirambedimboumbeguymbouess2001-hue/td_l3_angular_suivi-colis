import { AbstractControl, ValidationErrors } from '@angular/forms';

export function telephoneGabonais(c: AbstractControl): ValidationErrors | null {
  const valeur = String(c.value ?? '').replace(/\s/g, '');

  if (!valeur) {
    return null;
  }

  return /^0[67]\d{7}$/.test(valeur) ? null : { telephoneGabonais: true };
}