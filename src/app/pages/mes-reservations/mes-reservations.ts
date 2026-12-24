import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Reservations } from '../../services/reservations';
import { Evenements } from '../../services/evenements';
@Component({ selector:'app-mes-reservations', imports:[DatePipe],
  template:`<h1>Mes réservations</h1>
  @for (r of service.miennes(); track r.id) {
    @let e = evenements.trouver(r.evenementId);
    <p>{{ e?.titre }}, le {{ e?.date | date:'dd/MM/y HH:mm' }}, {{ r.nbPlaces }} place(s), réservé le {{ r.dateReservation | date:'dd/MM/y' }}
    <button (click)="service.annuler(r.id)">Annuler</button></p>
  } @empty { <p>Aucune réservation. Choisissez un événement dans la liste.</p> }` })
export class MesReservations {
  readonly service = inject(Reservations);
  readonly evenements = inject(Evenements);
}