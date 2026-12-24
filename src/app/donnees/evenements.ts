import { Evenement, Categorie } from '../modeles';
const e = (id:number, titre:string, categorie:Categorie, date:string, capacite:number, placesReservees:number): Evenement =>
  ({ id, titre, categorie, capacite, placesReservees, date:new Date(date), club:'Club '+['Robotique','Info','Sport'][id%3],
     lieu:'ISET Radès', description:`${titre} : activité ouverte à tous les étudiants.`, gratuit:id%2===0 });
export const EVENEMENTS: Evenement[] = [
  e(1,'Atelier Arduino','atelier','2027-01-12T14:00',20,8),
  e(2,'IA et métiers','conference','2027-01-20T10:00',100,100),   // complet
  e(3,'Hackathon','competition','2027-02-06T09:00',40,39),        // 1 place
  e(4,'Sortie à Zaghouan','sortie','2026-11-08T08:00',30,22),     // passé
  e(5,'Atelier Git','atelier','2027-01-15T13:00',25,21),
  e(6,'Pitch startup','competition','2027-03-03T15:00',50,12),
  e(7,'Cybersécurité','conference','2027-02-18T11:00',80,30),
  e(8,'Randonnée','sortie','2027-04-10T07:30',35,5),
];