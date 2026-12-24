import { inject } from '@angular/core';  // Injection de dépendances
import { CanActivateFn, Router } from '@angular/router';  // Types du routeur
import { Session } from '../services/session';  // Service de session
export const authGuard: CanActivateFn = (_route, state) =>  // Guard de connexion
  inject(Session).connecte() || inject(Router).createUrlTree(['/connexion'], { queryParams:{ retour:state.url } });  // Laisse passer, sinon redirige avec l'adresse de retour
export const organisateurGuard: CanActivateFn = () =>  // Guard organisateur
  inject(Session).role() === 'organisateur' || inject(Router).createUrlTree(['/evenements']);  // Laisse passer l'organisateur, sinon renvoie à la liste