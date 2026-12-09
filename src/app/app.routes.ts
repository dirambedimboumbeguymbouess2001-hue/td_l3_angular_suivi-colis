import { Routes } from '@angular/router';
import { ColisDetail } from './colis/colis-detail/colis-detail';
import { ColisForm } from './colis/colis-form/colis-form';
import { ColisListe } from './colis/colis-liste/colis-liste';
import { PageIntrouvable } from './page-introuvable/page-introuvable';

export const routes: Routes = [
  { path: '', redirectTo: 'colis', pathMatch: 'full' },
  { path: 'colis', component: ColisListe, title: 'Les colis' },
  { path: 'colis/nouveau', component: ColisForm, title: 'Nouveau colis' },
  { path: 'colis/:id/modifier', component: ColisForm, title: 'Modifier le colis' },
  { path: 'colis/:id', component: ColisDetail, title: 'Détail du colis' },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  { path: '**', component: PageIntrouvable, title: 'Page introuvable' },
];