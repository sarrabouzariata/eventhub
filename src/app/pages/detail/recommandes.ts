import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
@Component({
  selector:'app-recommandes', imports:[RouterLink],
  template:`<h2>Événements recommandés</h2>
  @for (e of suggestions(); track e.id) { <p><a [routerLink]="['/evenements', e.id]">{{ e.titre }}</a></p> }
  @empty { <p>Aucune suggestion pour le moment.</p> }`
})
export class Recommandes {
  readonly id = input.required<number>();
  private readonly service = inject(Evenements);
  readonly suggestions = computed(() => {
    const actuel = this.service.trouver(this.id());
    return this.service.liste().filter(e => e.id !== this.id() && e.categorie === actuel?.categorie && e.date > new Date() && e.placesReservees < e.capacite).slice(0,3);
  });
}