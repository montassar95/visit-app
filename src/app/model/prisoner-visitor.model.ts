import { Visitor } from "./visitor.model";

export class PrisonerVisitor {
  idPrisoner: string;
  idAccount: string;

  firstName: string;
  fatherName: string;
  grandFatherName: string;
  lastName: string;

  codeGouvernorat: string;
  codePrison: string;
  namePrison: string;
  codeResidance: string;
  anneeResidance: string;
  statutResidance: string;

  etat: string;
  situation: string;
  codeNationalite: string;
  nationalite: string;
  day: string;
  time: string;

  visitorsDto: Array<Visitor>;

  statutSMS: string;
  eventDate: string;

  centre: string;
  salle: string;

  dateLiberation: string;
  motifLiberation: string;

  statutFermer: string;
  nombreMutation: string;

  chambreNom: string;
  pavillonNom: string;
  complexeNom: string;
  centreNom: string;
  prisonNom: string;
  endDate: string;

  prisonOrig: string;

  highlight?: boolean; // ✅ permet l’animation
}
