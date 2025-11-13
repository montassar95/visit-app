export class AssignmentChambre {
  id?: number; // معرف التعيين
  prisonerId?: string; // معرف السجين

  firstName?: string;
  fatherName?: string;
  grandFatherName?: string;
  lastName?: string;
  codeNationalite?: string;

  codeGouvernorat?: string;
  codePrison?: string;
  namePrison?: string;
  codeResidance?: string;
  anneeResidance?: string;
  dateDebutResidance?: string;

  prisonId?: number;
  prisonName?: string;

  centreId?: number;
  centreName?: string;

  complexId?: number;
  complexeName?: string;

  pavillonId?: number;
  pavillonName?: string;

  chambreId?: number;
  chambreName?: string;

  prisonerCategoryId?: number;
  prisonerCategoryLabel?: string;

  raisonAffectationId?: number;
  raisonAffectationLabel?: string;
  raisonFermerId?: number;
  raisonFermerLabel?: string;

  startDate: string;
  endDate?: string;
}
