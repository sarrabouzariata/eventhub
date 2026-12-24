import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';
@Component({ selector:'app-connexion', imports:[ReactiveFormsModule],
  template:`<form [formGroup]="form" (ngSubmit)="envoyer()">
    <label>E-mail <input formControlName="email" type="email"></label>
    @if (form.controls.email.touched && form.controls.email.invalid) { <small>E-mail valide obligatoire.</small> }
    <label>Mot de passe <input formControlName="mdp" type="password"></label>
    @if (form.controls.mdp.touched && form.controls.mdp.invalid) { <small>Mot de passe obligatoire.</small> }
    <button>Se connecter</button>
    @if (echec()) { <p>E-mail ou mot de passe incorrect.</p> }
  </form>` })
export class Connexion {
  readonly retour = input<string>();
  readonly echec = signal(false);
  private readonly session = inject(Session);
  private readonly router = inject(Router);
  readonly form = inject(FormBuilder).nonNullable.group({ email:['', [Validators.required, Validators.email]], mdp:['', Validators.required] });
  envoyer() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { email, mdp } = this.form.getRawValue();
    if (this.session.connecter(email, mdp)) this.router.navigateByUrl(this.retour() ?? '/evenements');
    else this.echec.set(true);
  }
}