export class AudienceDto {
  id?: number;
  prisonerId?: number;

  // Infos Prisonnier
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
  dateDebutResidance?: string; // format "YYYY-MM-DD"

  dateAudience?: string; // format "YYYY-MM-DD"

  // Références judiciaires
  tribunalId?: number;
  tribunalName?: string;

  typeAudienceId?: number;
  typeAudienceLabel?: string;
} 
