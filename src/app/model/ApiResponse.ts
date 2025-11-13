export interface AmenPhotoResult {
  codgou: string;
  codpr: string;
  annee: string;
  mois: string;
  jour: string;
  codres: string;
  image: string;
}

export interface ApiResponse {
  status: number;
  message: string;
  result: AmenPhotoResult;
}
