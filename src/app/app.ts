import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EnTete } from './composants/en-tete/en-tete';
import { PiedPage } from './composants/pied-page/pied-page';
@Component({ selector:'app-root', imports:[RouterOutlet, EnTete, PiedPage],
  template:`<app-en-tete /><main><router-outlet /></main>
  @defer (on viewport) { <app-pied-page /> } @placeholder { <div>…</div> }` })
export class App {}
