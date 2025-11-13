import { TypeSanction } from "./typeSanction.model";

export class TypeSanctionDuree {
  id?: number;

  // On ne reçoit plus l'objet complet, juste l'ID et le label
  typeSanctionId?: number;
  label?: string;

  // Durée de la sanction en jours ou mois
  duree: number;
  // id?: number;

  // // Relation avec le type de sanction
  // typeSanction?: TypeSanction;

  // // Durée de la sanction en jours ou mois
  // duree: number;
}
