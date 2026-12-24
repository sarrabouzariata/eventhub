import { Injectable, computed, inject, signal } from '@angular/core';  // Outils Angular
import { Reservation } from '../modeles';  // Type Reservation
import { Evenements } from './evenements';  // Service des événements
import { Session } from './session';  // Service de session
@Injectable({ providedIn:'root' })  // Service unique
export class Reservations {  // Classe du service Reservations
  private readonly evenements = inject(Evenements);  // Injecte les événements
  private readonly session = inject(Session);  // Injecte la session
  private readonly _toutes = signal<Reservation[]>([]);  // État : toutes les réservations
  readonly miennes = computed(() => this._toutes().filter(r => r.email === this.session.utilisateur()?.email));  // Seulement les miennes, recalculé automatiquement
  dejaInscrit(id:number) { return this.miennes().some(r => r.evenementId === id); }  // Ai-je déjà réservé cet événement ?
  reserver(evenementId:number, nbPlaces:number, telephone:string): boolean {  // Effectue une réservation
    const u = this.session.utilisateur(), e = this.evenements.trouver(evenementId);  // Récupère l'utilisateur et l'événement
    if (!u || !e || e.date < new Date() || this.dejaInscrit(evenementId) || nbPlaces > e.capacite - e.placesReservees) return false;  // Refuse si une condition n'est pas respectée
    this._toutes.update(l => [...l, { id:Date.now(), evenementId, email:u.email, nbPlaces, telephone, dateReservation:new Date() }]);  // Nouveau tableau avec la réservation
    this.evenements.changerPlaces(evenementId, nbPlaces);  // Retire les places disponibles
    return true;  // Succès
  }  // Fin de reserver
  annuler(id:number) {  // Annule une réservation
    const r = this.miennes().find(r => r.id === id);  // La cherche parmi les miennes
    if (!r) return;  // Introuvable : on arrête
    this._toutes.update(l => l.filter(x => x.id !== id));  // Nouveau tableau sans elle
    this.evenements.changerPlaces(r.evenementId, -r.nbPlaces);  // Libère les places
  }  // Fin de annuler
}  // Fin de la classe