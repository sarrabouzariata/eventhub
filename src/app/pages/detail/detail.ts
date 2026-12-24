import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { EtatPlaces } from '../../pipes';
import { Recommandes } from './recommandes';
@Component({ selector:'app-detail', imports:[DatePipe, RouterLink, EtatPlaces, Recommandes],
  template:`@if (evenement(); as e) {
    <h1>{{ e.titre }}</h1><p>{{ e.description }}</p>
    <p>{{ e.categorie }}, {{ e.club }}, {{ e.lieu }}</p>
    <p>{{ e.date | date:'EEE d MMM y, HH:mm':undefined:'fr' }}, {{ e.gratuit ? 'Gratuit' : 'Payant' }}</p>
    <progress [max]="e.capacite" [value]="e.placesReservees"></progress>
    <p>{{ e.placesReservees }} / {{ e.capacite }} : {{ e.capacite - e.placesReservees | etatPlaces }}</p>
    @if (reservations.dejaInscrit(e.id)) { <p>Vous êtes déjà inscrit</p> }
    @else if (e.placesReservees < e.capacite && e.date > maintenant) { <a [routerLink]="['/evenements', e.id, 'reserver']">Réserver</a> }
    @defer (on viewport) { <app-recommandes [id]="e.id" /> } @placeholder { <p>Suggestions</p> } @loading { <p>Chargement…</p> }
  } @else { <p>Événement introuvable. <a routerLink="/evenements">Retour à la liste</a></p> }` })
export class Detail {
  readonly id = input.required({ transform:numberAttribute });
  private readonly service = inject(Evenements);
  readonly reservations = inject(Reservations);
  readonly maintenant = new Date();
  readonly evenement = computed(() => this.service.trouver(this.id()));
}