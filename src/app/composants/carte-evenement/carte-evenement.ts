import { Component, computed, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles';
@Component({
  selector:'app-carte-evenement', imports:[DatePipe, RouterLink],
  template:`
  @let e = evenement();
  <article [class.termine]="termine()">
    @switch (e.categorie) {
      @case ('atelier') { <span style="background:#1d4ed8">Atelier</span> }
      @case ('conference') { <span style="background:#7e22ce">Conférence</span> }
      @case ('competition') { <span style="background:#b91c1c">Compétition</span> }
      @case ('sortie') { <span style="background:#15803d">Sortie</span> }
    }
    <h2><a [routerLink]="['/evenements', e.id]">{{ e.titre }}</a></h2>
    <p>{{ e.club }}, {{ e.lieu }}</p>
    <p>{{ e.date | date:'EEE d MMM y, HH:mm':undefined:'fr' }}</p>
    <p>{{ e.gratuit ? 'Gratuit' : 'Payant' }} @if (termine()) { <strong>Terminé</strong> }</p>
    <button type="button" (click)="favori.emit(e.id)">Ajouter aux favoris</button>
  </article>`,
  styles:`article{border:2px solid;padding:1rem;height:100%;box-sizing:border-box} span{color:#fff;padding:.2rem .6rem} .termine{opacity:.5;filter:grayscale(1)}`
})
export class CarteEvenement {
  readonly evenement = input.required<Evenement>();
  readonly favori = output<number>();
  readonly termine = computed(() => this.evenement().date < new Date());
}