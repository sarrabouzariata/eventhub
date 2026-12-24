import { Injectable, signal } from '@angular/core';  // Outils Angular
import { EVENEMENTS } from '../donnees/evenements';  // Données de départ
import { Evenement } from '../modeles';  // Type Evenement
@Injectable({ providedIn:'root' })  // Service unique
export class Evenements {  // Classe du service Evenements
  private readonly _liste = signal<Evenement[]>(EVENEMENTS);  // État : la liste des événements
  readonly liste = this._liste.asReadonly();  // Lecture seule
  trouver(id:number) { return this._liste().find(e => e.id === id); }  // Cherche par identifiant
  ajouter(data: Omit<Evenement,'id'|'placesReservees'>): number {  // Ajoute un événement (sans id ni places)
    const id = Math.max(0, ...this._liste().map(e => e.id)) + 1;  // Nouvel id = plus grand id + 1
    this._liste.update(l => [...l, { ...data, id, placesReservees:0 }]);  // Nouveau tableau avec l'événement
    return id;  // Renvoie l'id créé
  }  // Fin de ajouter
  changerPlaces(id:number, delta:number) {  // Modifie les places (+ ou -)
    this._liste.update(l => l.map(e => e.id === id ? { ...e, placesReservees:e.placesReservees + delta } : e));  // Copie l'événement concerné, garde les autres
  }  // Fin de changerPlaces
}  // Fin de la classe