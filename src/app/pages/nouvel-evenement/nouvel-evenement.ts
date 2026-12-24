import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators as V } from '@angular/forms';
import { Router } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Categorie } from '../../modeles';
import { dateFuture } from '../../validateurs';
@Component({ selector:'app-nouvel-evenement', imports:[ReactiveFormsModule],
  template:`<form [formGroup]="form" (ngSubmit)="publier()">
    <label>Titre (5 à 60 caractères) <input formControlName="titre"></label>
    <label>Description (20 caractères minimum) <textarea formControlName="description"></textarea></label>
    <label>Catégorie <select formControlName="categorie">
      <option value="atelier">Atelier</option><option value="conference">Conférence</option><option value="competition">Compétition</option><option value="sortie">Sortie</option></select></label>
    <label>Club <input formControlName="club"></label>
    <label>Lieu <input formControlName="lieu"></label>
    <label>Date et heure <input type="datetime-local" formControlName="date"></label>
    @if (form.controls.date.touched && form.controls.date.hasError('dateFuture')) { <small>Choisissez une date future.</small> }
    <label>Capacité (entier, 5 minimum) <input type="number" formControlName="capacite"></label>
    <label><input type="checkbox" formControlName="gratuit"> Gratuit</label>
    <button [disabled]="form.invalid">Publier</button>
  </form>`, styles:`label{display:block;margin-top:1rem}` })
export class NouvelEvenement {
  private readonly service = inject(Evenements);
  private readonly router = inject(Router);
  readonly form = inject(FormBuilder).nonNullable.group({
    titre:['', [V.required, V.minLength(5), V.maxLength(60)]],
    description:['', [V.required, V.minLength(20)]],
    categorie:['atelier' as Categorie, V.required],
    club:['', V.required], lieu:['', V.required],
    date:['', [V.required, dateFuture]],
    capacite:[5, [V.required, V.min(5), V.pattern(/^\d+$/)]],
    gratuit:[true],
  });
  publier() {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const id = this.service.ajouter({ ...v, date:new Date(v.date) });
    this.router.navigate(['/evenements', id]);
  }
}