export class PrisonLocal {
  id: number;

  codeGou: string;
  codePr: string;
  name: string;
  type: string;

  
  compteHier?: number; // حساب الأمس
  nombreEntrants?: number; // الدخلون
  nombreSortants?: number; // الخارجون
  compteAujourdhui?: number; // حساب اليوم

  compteHospitalises?: number; //حساب المستشفيات
}
