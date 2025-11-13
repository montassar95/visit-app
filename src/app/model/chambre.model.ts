import { Pavillon } from "./pavillon.model";

export class Chambre {
  id?: number;
  name: string;
  codeGouvernorat: string;
  codePrison: string;
  namePrison: string;
  type: string;
  capacite: number;
  pavillon: Pavillon;
  compteHier?: number; // حساب الأمس
  nombreEntrants?: number; // الدخلون
  nombreSortants?: number; // الخارجون
  compteAujourdhui?: number; // حساب اليوم
}
