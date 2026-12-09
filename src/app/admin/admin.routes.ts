import { Routes } from '@angular/router';
import { AdminAccueil } from './admin-accueil/admin-accueil';

export const ADMIN_ROUTES: Routes = [
  { path: '', component: AdminAccueil, title: 'Administration' },
];