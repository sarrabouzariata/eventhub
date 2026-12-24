import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';
@Component({ selector:'app-en-tete', imports:[RouterLink, RouterLinkActive],
  template:`<header><strong>EventHub</strong>
  <a routerLink="/evenements" routerLinkActive="actif">Événements</a>
  <a routerLink="/mes-reservations" routerLinkActive="actif">Mes réservations ({{ reservations.miennes().length }})</a>
  @if (session.role() === 'organisateur') { <a routerLink="/organisateur/nouveau" routerLinkActive="actif">Nouvel événement</a> }
  @if (session.utilisateur(); as u) { <span>{{ u.nom }}</span> <button (click)="session.deconnecter()" routerLink="/evenements">Déconnexion</button> }
  @else { <a routerLink="/connexion">Connexion</a> }
  </header>`,
  styles:`header{display:flex;flex-wrap:wrap;gap:1rem;padding:1rem;border-bottom:3px solid} .actif{font-weight:bold}` })
export class EnTete {
  readonly session = inject(Session);
  readonly reservations = inject(Reservations);
}