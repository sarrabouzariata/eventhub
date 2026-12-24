import { Pipe, PipeTransform } from '@angular/core';  // Outils pour créer un pipe
import { Evenement } from '../modeles';  // Type Evenement
@Pipe({ name:'filtreEvenements' })  // Nom utilisé dans le template
export class FiltreEvenements implements PipeTransform {  // Pipe de filtre
  transform(l:Evenement[], texte:string, categorie:string) {  // Reçoit la liste, le texte et la catégorie
    const t = texte.trim().toLowerCase();  // Texte sans espaces et en minuscules
    return l.filter(e => (categorie === 'toutes' || e.categorie === categorie) && `${e.titre} ${e.club}`.toLowerCase().includes(t));  // Garde ce qui correspond, dans un nouveau tableau
  }  // Fin de transform
}  // Fin du pipe
@Pipe({ name:'triEvenements' })  // Nom du pipe de tri
export class TriEvenements implements PipeTransform {  // Pipe de tri
  transform(l:Evenement[], tri:string) {  // Reçoit la liste et le critère
    const reste = (e:Evenement) => e.capacite - e.placesReservees;  // Calcule les places restantes
    return [...l].sort((a,b) => tri === 'places' ? reste(b) - reste(a) : (+a.date - +b.date) * (tri === 'desc' ? -1 : 1));  // Trie une copie : par places ou par date
  }  // Fin de transform
}  // Fin du pipe
@Pipe({ name:'etatPlaces' })  // Nom du pipe d'état
export class EtatPlaces implements PipeTransform {  // Pipe d'état des places
  transform(n:number, seuil = 5) {  // Seuil par défaut : 5
    return n <= 0 ? 'Complet' : n === 1 ? 'Dernière place !' : n < seuil ? `Plus que ${n} places` : `${n} places disponibles`;  // Choisit le message selon le nombre
  }  // Fin de transform
}  // Fin du pipe