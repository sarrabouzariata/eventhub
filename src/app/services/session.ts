import { Injectable, computed, signal } from '@angular/core';  // Outils Angular
import { Utilisateur } from '../modeles';  // Type Utilisateur
const COMPTES: (Utilisateur & {mdp:string})[] = [  // Liste des comptes, avec mot de passe
  { email:'etudiant@iset.tn', mdp:'etudiant123', nom:'Sami Ben Ali', role:'etudiant' },  // Compte étudiant
  { email:'club@iset.tn', mdp:'club123', nom:'Club Info', role:'organisateur' },  // Compte organisateur
];  // Fin de la liste
@Injectable({ providedIn:'root' })  // Service unique pour toute l'application
export class Session {  // Classe du service Session
  private readonly _user = signal<Utilisateur|null>(null);  // Utilisateur connecté (null = personne)
  readonly utilisateur = this._user.asReadonly();  // Lecture seule pour les autres
  readonly connecte = computed(() => this._user() !== null);  // Vrai si quelqu'un est connecté
  readonly role = computed(() => this._user()?.role);  // Rôle, ou undefined
  connecter(email:string, mdp:string): boolean {  // Tente une connexion
    const c = COMPTES.find(c => c.email === email && c.mdp === mdp);  // Cherche le compte correspondant
    if (c) this._user.set({ email:c.email, nom:c.nom, role:c.role });  // Si trouvé, mémorise sans le mot de passe
    return !!c;  // Renvoie vrai ou faux
  }  // Fin de connecter
  deconnecter() { this._user.set(null); }  // Déconnexion
}  // Fin de la classe