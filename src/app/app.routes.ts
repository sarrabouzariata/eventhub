import { Routes } from '@angular/router';
import { authGuard, organisateurGuard } from './guards';
import { Liste } from './pages/liste/liste';
export const routes: Routes = [
  { path:'', redirectTo:'evenements', pathMatch:'full' },
  { path:'evenements', component:Liste },
  { path:'evenements/:id', loadComponent:() => import('./pages/detail/detail').then(m => m.Detail) },
  { path:'evenements/:id/reserver', canActivate:[authGuard], loadComponent:() => import('./pages/reservation/reservation').then(m => m.Reservation) },
  { path:'mes-reservations', canActivate:[authGuard], loadComponent:() => import('./pages/mes-reservations/mes-reservations').then(m => m.MesReservations) },
  { path:'organisateur/nouveau', canActivate:[authGuard, organisateurGuard], loadComponent:() => import('./pages/nouvel-evenement/nouvel-evenement').then(m => m.NouvelEvenement) },
  { path:'connexion', loadComponent:() => import('./pages/connexion/connexion').then(m => m.Connexion) },
  { path:'**', loadComponent:() => import('./pages/introuvable/introuvable').then(m => m.Introuvable) },
];
