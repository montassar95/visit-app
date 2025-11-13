export class HospitalisationDto {
  id?: number;
  prisonerId?: string; // correspond à l'ID du prisonnier (string si ton back renvoie string)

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

  // Relations → IDs pour persister
  hospitalId?: number;
  specialiteId?: number;
  medecinId?: number;
  etatUrgenceId?: number;

  // Relations → labels pour affichage
  hospitalName?: string;
  specialiteName?: string;
  medecinName?: string;
  etatUrgenceLabel?: string;

  admissionDate?: string; // format "YYYY-MM-DD"
  dischargeDate?: string; // format "YYYY-MM-DD"
}
