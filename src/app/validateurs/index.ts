import { ValidatorFn } from '@angular/forms';  // Type d'un validateur
export const nomComplet: ValidatorFn = c => String(c.value ?? '').trim().split(/\s+/).length >= 2 ? null : { nomComplet:true };  // Au moins deux mots, sinon erreur
export const placesDisponibles = (restantes:number): ValidatorFn => c => c.value > restantes ? { placesDisponibles:{ restantes } } : null;  // Erreur si la demande dépasse les places restantes
export const dateFuture: ValidatorFn = c => !c.value || new Date(c.value) > new Date() ? null : { dateFuture:true };  // Erreur si la date n'est pas dans le futur