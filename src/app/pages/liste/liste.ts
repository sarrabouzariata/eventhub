import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Evenements } from '../../services/evenements';
import { FiltreEvenements, TriEvenements } from '../../pipes';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
@Component({
  selector:'app-liste', imports:[FormsModule, FiltreEvenements, TriEvenements, CarteEvenement],
  template:`
  <p>Favoris : {{ favoris().length }}</p>
  <input [(ngModel)]="texte" placeholder="Titre ou club" aria-label="Recherche">
  <select [(ngModel)]="categorie" aria-label="Catégorie">
    <option value="toutes">Toutes</option><option value="atelier">Ateliers</option><option value="conference">Conférences</option>
    <option value="competition">Compétitions</option><option value="sortie">Sorties</option>
  </select>
  <select [(ngModel)]="tri" aria-label="Tri">
    <option value="asc">Date croissante</option><option value="desc">Date décroissante</option><option value="places">Places restantes</option>
  </select>
  <section>
    @for (e of service.liste() | filtreEvenements:texte:categorie | triEvenements:tri; track e.id) {
      <app-carte-evenement [evenement]="e" (favori)="ajouter($event)" />
    } @empty { <p>Aucun événement ne correspond à votre recherche</p> }
  </section>`,
  styles:`section{display:grid;gap:1rem;margin-top:1rem;grid-template-columns:repeat(auto-fill,minmax(16rem,1fr))}`
})
export class Liste {
  readonly service = inject(Evenements);
  readonly favoris = signal<number[]>([]);
  texte = ''; categorie = 'toutes'; tri = 'asc';
  ajouter(id:number) { this.favoris.update(f => f.includes(id) ? f : [...f, id]); }
}