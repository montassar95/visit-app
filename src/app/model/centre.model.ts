 
import { PrisonLocal } from "./prisonLocal.model";

export class Centre {
  id: number;
  name: string;
  prison: PrisonLocal;
  compteHier?: number; // حساب الأمس
  nombreEntrants?: number; // الدخلون
  nombreSortants?: number; // الخارجون
  compteAujourdhui?: number; // حساب اليوم
}
