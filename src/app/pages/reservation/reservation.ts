import { Component, OnInit, inject, input, numberAttribute, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet, placesDisponibles } from '../../validateurs';
@Component({
  selector:'app-reservation', imports:[ReactiveFormsModule, RouterLink],
  template:`
  @if (confirme()) { <p>Réservation confirmée. <a routerLink="/mes-reservations">Mes réservations</a></p> }
  @else {
    <form [formGroup]="form" (ngSubmit)="envoyer()">
      <label>Nom complet <input formControlName="nom"></label>
      @if (erreur('nom')) { <small>Saisissez au moins deux mots.</small> }
      <label>Téléphone <input formControlName="telephone"></label>
      @if (erreur('telephone')) { <small>Saisissez 8 chiffres.</small> }
      <label>Places <input type="number" formControlName="places"></label>
      @if (erreur('places')) { <small>De 1 à 4, dans la limite des places restantes.</small> }
      <label><input type="checkbox" formControlName="reglement"> J’accepte le règlement du club</label>
      @if (erreur('reglement')) { <small>Acceptation obligatoire.</small> }
      <button>Réserver</button>
      @if (refus()) { <p>Réservation impossible : événement complet, terminé ou déjà réservé.</p> }
    </form>
  }`,
  styles:`label{display:block;margin-top:1rem} small{color:#b91c1c}`
})
export class Reservation implements OnInit {
  readonly id = input.required({ transform:numberAttribute });
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  readonly confirme = signal(false);
  readonly refus = signal(false);
  readonly form = inject(FormBuilder).nonNullable.group({
    nom:[inject(Session).utilisateur()?.nom ?? '', [Validators.required, nomComplet]],
    telephone:['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
    places:[1, [Validators.required, Validators.min(1), Validators.max(4)]],
    reglement:[false, Validators.requiredTrue],
  });
  ngOnInit() {
    const e = this.evenements.trouver(this.id());
    if (e) this.form.controls.places.addValidators(placesDisponibles(e.capacite - e.placesReservees));
    this.form.controls.places.updateValueAndValidity();
  }
  erreur(nom:'nom'|'telephone'|'places'|'reglement') { const c = this.form.controls[nom]; return c.invalid && c.touched; }
  envoyer() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    const ok = this.reservations.reserver(this.id(), v.places, v.telephone);
    this.confirme.set(ok); this.refus.set(!ok);
  }
}