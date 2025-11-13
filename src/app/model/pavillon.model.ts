import { Complexe } from "./complexe.model";

export class Pavillon {
  id: number;
  name: string;
  complexe: Complexe;
  compteHier?: number; // حساب الأمس
  nombreEntrants?: number; // الدخلون
  nombreSortants?: number; // الخارجون
  compteAujourdhui?: number; // حساب اليوم
}
