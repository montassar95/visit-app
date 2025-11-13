export class PrisonerDto {
  idPrisoner: string;
  firstName: string;
  lastName: string;
  fatherName: string;
  grandFatherName: string;

  codeNationalite: string;
  nationalite: string;

  codeGouvernorat: string;
  codePrison: string;
  namePrison: string;
  codeResidance: string;
  anneeResidance: string;
  statutResidance: string;
  numDetention: string;
  eventDate: string;

  etat: string;
  situation: string;
  type: string;

  dateDebutPunition: string;
  dateFinPunition: string;

  // Champs supplémentaires
  birthDate: string;
  motherName: string;
  maternalGrandmotherName: string;
  sex: string;
  adresse: string;
  partenaire: string;
  nombreEnfant: string;
  profession: string;
  niveauCulturel: string;

  dateLiberation: string;
  motifLiberation: string;
}
