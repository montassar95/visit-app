import { Centre } from "./centre.model";

export class Complexe {
  id: number;
  name: string;
  centre: Centre;
  compteHier?: number; // حساب الأمس
  nombreEntrants?: number; // الدخلون
  nombreSortants?: number; // الخارجون
  compteAujourdhui?: number; // حساب اليوم
}
