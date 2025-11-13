import { Chambre } from "./chambre.model";
import { DetenuParticipant } from "./detenuParticipant.model";

import { Participant } from "./participant.model";
import { RaisonSanction } from "./raisonSanction.model";
import { Rapporteur } from "./rapporteur.model";
import { SanctionParticipant } from "./sanctionParticipant.model";
import { SanctionRaison } from "./sanctionRaison.model";
import { SanctionRapporteur } from "./sanctionRapporteur.model";
import { SanctionTypeDuree } from "./sanctionTypeDuree.model";
import { TypeSanctionDuree } from "./typeSanctionDuree.model";

export class SanctionDto {
  // Identité du détenu
  id?: number;
  prisonerId?: number;
  firstName: string;
  fatherName: string;
  grandFatherName: string;
  lastName: string;
  codeNationalite: string;

  // Informations sur la prison et la résidence
  codeGouvernorat?: string;
  codePrison?: string;
  namePrison?: string;
  codeResidance?: string;
  anneeResidance?: string;
  dateDebutResidance?: string; // format "YYYY-MM-DD"

  // Informations sur la sanction
  dateConseil?: string; // تاريخ المجلس
  numeroReference?: string; // رقم الإحالة
  jourIncident?: string; // يوم الواقعة
  sanctionText?: string; // نص العقوبة
  infractionText?: string; // نص المخالفة

  // Sélections
  chambreIsolement?: Chambre;
  chambreTransfert?: Chambre;

  

  // Listes dynamiques
  sanctionParticipants?: Participant[];
  sanctionRapporteurs?: Rapporteur[];
  sanctionTypeSanctionDuree?: SanctionTypeDuree [];
  sanctionRaisonsSanction?: RaisonSanction[];
}
