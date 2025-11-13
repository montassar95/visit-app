import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { PrisonerVisitor } from "../model/prisoner-visitor.model";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { Prison } from "../model/prison.model";
import { Visitor } from "../model/visitor.model";
import { TotalByDay } from "../model/total-by-day.model";
import { SmsTiming } from "../model/sms-timing.model";
import { ApiResponse } from "../model/ApiResponse";
import { SanctionDto } from "../model/sanctionDto.model";
import { HospitalisationDto } from "../model/hospitalisationDto.model";
import { Hospital } from "../model/hospital.model";
import { Medecin } from "../model/medecin.model";
import { EtatUrgence } from "../model/etatUrgence.model";
import { Specialite } from "../model/specialite.model";
import { Tribunal } from "../model/tribunal.model";
import { TypesAudience } from "../model/typesAudience.model";
import { AudienceDto } from "../model/audienceDto.model";
import { Chambre } from "../model/chambre.model";
import { RaisonSanction } from "../model/raisonSanction.model";
import { TypeSanction } from "../model/typeSanction.model";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";
import { Centre } from "../model/centre.model";
import { Complexe } from "../model/complexe.model";
import { Pavillon } from "../model/pavillon.model";
import { PrisonLocal } from "../model/prisonLocal.model";
import { RaisonAffectationChambre } from "../model/raisonAffectationChambre .model";
import { PrisonerCategory } from "../model/prisonerCategory.model";
import { AssignmentChambre } from "../model/assignmentChambre.model";
import { SecurityCenter } from "../model/securityCenter.model";
import { SecurityZone } from "../model/securityZone.model";
import { EventSMS } from "../model/eventSMS.model";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
@Injectable({
  providedIn: "root",
})
export class PrisonerVisitorService {
  constructor(private http: HttpClient, private fb: FormBuilder) {}
  private selectedPrison: any;
  // Dans ton service
  setPrison(prison: any) {
    this.selectedPrison = prison;
    localStorage.setItem("selectedPrison", JSON.stringify(prison));
  }

  getPrison() {
    if (!this.selectedPrison) {
      const p = localStorage.getItem("selectedPrison");
      if (p) this.selectedPrison = JSON.parse(p);
    }
    return this.selectedPrison;
  }

  buildCodeImage(
    codeGouv: string,
    codePrison: string,
    eventDate: any,
    codeResidance: string
  ): string {
    let yyyymmdd = "";
    if (eventDate) {
      const date = new Date(eventDate);
      yyyymmdd =
        date.getFullYear().toString() +
        ("0" + (date.getMonth() + 1)).slice(-2) +
        ("0" + date.getDate()).slice(-2);
    }
    return `${codeGouv}${codePrison}${yyyymmdd}${codeResidance}`;
  }
  createPrisonerForm(): FormGroup {
    return this.fb.group({
      idPrisoner: [null, Validators.required],
      firstName: [null, Validators.required],
      fatherName: [null, Validators.required],
      grandFatherName: [null, Validators.required],
      lastName: [null, Validators.required],
      codeGouvernorat: [null, Validators.required],
      codePrison: [null, Validators.required],
      namePrison: [null, Validators.required],
      codeResidance: [null, Validators.required],
      anneeResidance: [null, Validators.required],
      statutResidance: [null, Validators.required],
      numDetention: [null, Validators.required],
      eventDate: [null, Validators.required],
      etat: [null, Validators.required],
      codeNationalite: [null, Validators.required],
      affaires: [null, Validators.required],
      room: [null],
      day: [null],
      time: [null],
      centre: [null],
      salle: [null],
      numeroPecule: [null],
      anneePecule: [null],
      soldeExistant: [null],
      identifiantRibPoste: [null],
      identifianttaxiphone: [null],
      // === Champs supplémentaires ajoutés depuis la requête 1 ===
      birthDate: [null],
      motherName: [null],
      maternalGrandmotherName: [null],
      sex: [null],
      adresse: [null],
      partenaire: [null],
      nombreEnfant: [null],
      profession: [null],
      niveauCulturel: [null],
      // === Champs supplémentaires ajoutés depuis la requête 2 ===
      tnumseqaff: [null],

      numAffaire: [null],
      tribunal: [null],
      dateJugement: [null],

      situationPenal: [null],
      contestation: [null],

      typeAffaire: [null],
      accusation: [null],

      totaleJugement: [null],
      typeJugement: [null],
      dateDebutPunition: [null],
      dateFinPunition: [null],
    });
  }
  savePrisonerVisitor(
    prisonVisitor: PrisonerVisitor
  ): Observable<PrisonerVisitor> {
    return this.http.post<PrisonerVisitor>(
      `${environment.baseApi}/relationshipTypes/create`,
      prisonVisitor
    );
  }

  getPrisonerVisitor(idPrisoner: string): Observable<PrisonerVisitor> {
    console.log(
      `${environment.baseApi}/relationshipTypes/idPrisoner/${idPrisoner}`
    );
    return this.http.get<PrisonerVisitor>(
      `${environment.baseApi}/relationshipTypes/idPrisoner/${idPrisoner}`
    );
  }
  getEntrantEvents(idPrisoner: string): Observable<EventSMS[]> {
    console.log(
      `${environment.baseApi}/relationshipTypes/entrant/${idPrisoner}`
    );
    return this.http.get<EventSMS[]>(
      `${environment.baseApi}/relationshipTypes/entrant/${idPrisoner}`
    );
  }
  getPrisonerFromPenal(idPrisoner: string): Observable<PrisonerVisitor> {
    console.log(
      `${environment.baseApi}/relationshipTypes/idPrisonerFromPenal/${idPrisoner}`
    );
    return this.http.get<PrisonerVisitor>(
      `${environment.baseApi}/relationshipTypes/idPrisonerFromPenal/${idPrisoner}`
    );
  }
  getVisitors(
    codeGouvernorat: string,
    codePrison: string,
    codeResidance
  ): Observable<Visitor[]> {
    console.log(
      `${environment.baseApi}/visitors/searchByAmen/${codeGouvernorat}/${codePrison}/${codeResidance}`
    );
    return this.http.get<Visitor[]>(
      `${environment.baseApi}/visitors/searchByAmen/${codeGouvernorat}/${codePrison}/${codeResidance}`
    );
  }
  getResidant(formValue: {
    prison: PrisonLocal;
  }): Observable<PrisonerVisitor[]> {
    console.log(
      `${environment.baseApi}/relationshipTypes/findResidantPrisonersByLocation/${formValue.prison.codeGou}/${formValue.prison.codePr}`
    );
    return this.http.get<PrisonerVisitor[]>(
      `${environment.baseApi}/relationshipTypes/findResidantPrisonersByLocation/${formValue.prison.codeGou}/${formValue.prison.codePr}`
    );
  }
  getEntering(formValue: {
    prison: PrisonLocal;
    from: string;
    to: string;
  }): Observable<PrisonerVisitor[]> {
    console.log(
      `${environment.baseApi}/relationshipTypes/findPrisonersEnteringByPeriodAndLocation/${formValue.from}/${formValue.to}/${formValue.prison.codeGou}/${formValue.prison.codePr}`
    );
    return this.http.get<
      PrisonerVisitor[]
    >(`${environment.baseApi}/relationshipTypes/findPrisonersEnteringByPeriodAndLocation/
      ${formValue.from}/${formValue.to}/${formValue.prison.codeGou}/${formValue.prison.codePr}`);
  }

  getMutating(formValue: {
    prison: PrisonLocal;
    from: string;
    to: string;
  }): Observable<PrisonerVisitor[]> {
    console.log(
      `${environment.baseApi}/relationshipTypes/findPrisonersMutatingByPeriodAndLocation/${formValue.from}/${formValue.to}/${formValue.prison.codeGou}/${formValue.prison.codePr}`
    );
    return this.http.get<
      PrisonerVisitor[]
    >(`${environment.baseApi}/relationshipTypes/findPrisonersMutatingByPeriodAndLocation/
      ${formValue.from}/${formValue.to}/${formValue.prison.codeGou}/${formValue.prison.codePr}`);
  }

  getMutatingSortant(formValue: {
    prison: PrisonLocal;
    from: string;
    to: string;
  }): Observable<PrisonerVisitor[]> {
    console.log(
      `${environment.baseApi}/relationshipTypes/findPrisonersMutatingSortantByPeriodandLocation/${formValue.from}/${formValue.to}/${formValue.prison.codeGou}/${formValue.prison.codePr}`
    );
    return this.http.get<
      PrisonerVisitor[]
    >(`${environment.baseApi}/relationshipTypes/findPrisonersMutatingSortantByPeriodandLocation/
      ${formValue.from}/${formValue.to}/${formValue.prison.codeGou}/${formValue.prison.codePr}`);
  }

  getWithoutVisit(formValue: {
    prison: PrisonLocal;

    nom?: string;
    prenom?: string;
    nomPere?: string;
  }): Observable<PrisonerVisitor[]> {
    // Construire les query params pour tous les champs facultatifs
    const params: any = {};

    if (formValue.nom) params.nom = formValue.nom;
    if (formValue.prenom) params.prenom = formValue.prenom;
    if (formValue.nomPere) params.nomPere = formValue.nomPere;

    const url =
      `${environment.baseApi}/relationshipTypes/findPrisonersExistingByLocationWithOutVisit/` +
      `${formValue.prison.codeGou}/${formValue.prison.codePr}`;

    console.log("URL avec query params :", url, params);

    return this.http.get<PrisonerVisitor[]>(url, { params });
  }

  getAllPrisonersExisting(formValue: {
    prison: Prison;

    nom?: string;
    prenom?: string;
    nomPere?: string;
    idPrisoner?: string;
    numeroEcrou?: string;
  }): Observable<PrisonerVisitor[]> {
    // Construire les query params pour tous les champs facultatifs
    const params: any = {};

    if (formValue.nom) params.nom = formValue.nom;
    if (formValue.prenom) params.prenom = formValue.prenom;
    if (formValue.nomPere) params.nomPere = formValue.nomPere;

    if (formValue.idPrisoner) params.idPrisoner = formValue.idPrisoner;
    if (formValue.numeroEcrou) params.numeroEcrou = formValue.numeroEcrou;

    const url =
      `${environment.baseApi}/relationshipTypes/findAllPrisonersExisting/` +
      `${formValue.prison.codeGouvernorat}/${formValue.prison.codePrison}`;

    console.log("URL avec query params :", url, params);

    return this.http.get<PrisonerVisitor[]>(url, { params });
  }

  getAllPrisonersExistingFromPenal(formValue: {
    prison: PrisonLocal;

    nom?: string;
    prenom?: string;
    nomPere?: string;
    idPrisoner?: string;
    numeroEcrou?: string;
  }): Observable<PrisonerVisitor[]> {
    // Construire les query params pour tous les champs facultatifs
    const params: any = {};

    if (formValue.nom) params.nom = formValue.nom;
    if (formValue.prenom) params.prenom = formValue.prenom;
    if (formValue.nomPere) params.nomPere = formValue.nomPere;

    if (formValue.idPrisoner) params.idPrisoner = formValue.idPrisoner;
    if (formValue.numeroEcrou) params.numeroEcrou = formValue.numeroEcrou;

    const url =
      `${environment.baseApi}/relationshipTypes/findAllPrisonersExistingFromPenal/` +
      `${formValue.prison.codeGou}/${formValue.prison.codePr}`;

    console.log("URL avec query params :", url, params);

    return this.http.get<PrisonerVisitor[]>(url, { params });
  }

  getLeaving(formValue: {
    prison: PrisonLocal;
    from: string;
    to: string;
  }): Observable<PrisonerVisitor[]> {
    console.log(
      `${environment.baseApi}/relationshipTypes/findPrisonersLeavingByPeriodAndLocation/${formValue.from}/${formValue.to}/${formValue.prison.codeGou}/${formValue.prison.codePr}`
    );
    return this.http.get<
      PrisonerVisitor[]
    >(`${environment.baseApi}/relationshipTypes/findPrisonersLeavingByPeriodAndLocation/
      ${formValue.from}/${formValue.to}/${formValue.prison.codeGou}/${formValue.prison.codePr}`);
  }

  // getVisite(formValue: {
  //   prison: Prison;
  //   day: string;
  //   time: string;
  // }): Observable<PrisonerVisitor[]> {
  //   console.log(
  //     `${environment.baseApi}/relationshipTypes/findByTimeAndDayAndPrisonAndStatutOpen/${formValue.time}/${formValue.day}/${formValue.prison.codeGouvernorat}/${formValue.prison.codePrison}`
  //   );
  //   return this.http.get<
  //     PrisonerVisitor[]
  //   >(`${environment.baseApi}/relationshipTypes/findByTimeAndDayAndPrisonAndStatutOpen/
  //     ${formValue.time}/${formValue.day}/${formValue.prison.codeGouvernorat}/${formValue.prison.codePrison}`);
  // }
  getVisite(formValue: {
    prison: PrisonLocal;
    day?: string;
    time?: string;
    nom?: string;
    prenom?: string;
    nomPere?: string;
    idPrisoner: string;
    numeroEcrou: string;
  }): Observable<PrisonerVisitor[]> {
    let params = new HttpParams();

    if (formValue.day) params = params.set("day", formValue.day);
    if (formValue.time) params = params.set("time", formValue.time);
    if (formValue.nom) params = params.set("nom", formValue.nom);
    if (formValue.prenom) params = params.set("prenom", formValue.prenom);
    if (formValue.nomPere) params = params.set("nomPere", formValue.nomPere);
    if (formValue.idPrisoner)
      params = params.set("idPrisoner", formValue.idPrisoner);
    if (formValue.numeroEcrou)
      params = params.set("numeroEcrou", formValue.numeroEcrou);

    const url =
      `${environment.baseApi}/relationshipTypes/findByTimeAndDayAndPrisonAndStatutOpen/` +
      `${formValue.prison.codeGou}/${formValue.prison.codePr}`;

    console.log("URL avec query params :", url, params.toString());

    return this.http.get<PrisonerVisitor[]>(url, { params });
  }

  getVisitePdf(
    prison: PrisonLocal,
    day: string,
    time: string
  ): Observable<ArrayBuffer> {
    console.log(
      `${environment.baseApi}/relationshipTypes/findByTimeAndDayAndPrisonAndStatutOpenPdf/${time}/${day}/${prison.codeGou}/${prison.codePr}`
    );
    return this.http.get(
      `${environment.baseApi}/relationshipTypes/findByTimeAndDayAndPrisonAndStatutOpenPdf/
      ${time}/${day}/${prison.codeGou}/${prison.codePr}`,
      { responseType: "arraybuffer" }
    );
  }

  // getMatrix(prison: Prison, centre:string , salle:string): Observable<any> {
  //   console.log(`${environment.baseApi}/relationshipTypes/getCountMatrix/${prison.codeGouvernorat}/${prison.codePrison}`);
  //   return this.http.get(
  //     `${environment.baseApi}/relationshipTypes/getCountMatrix/${prison.codeGouvernorat}/${prison.codePrison}/centre/salle`
  //     );
  //  }
  getMatrix(prison: Prison, centre: string, salle: string): Observable<any> {
    // Appel HTTP avec les paramètres centre et salle dynamiques
    return this.http.get(
      `${environment.baseApi}/relationshipTypes/getCountMatrix/${prison.codeGouvernorat}/${prison.codePrison}/${centre}/${salle}`
    );
  }

  getTotalByDays(prison: Prison): Observable<TotalByDay[]> {
    console.log(
      `${environment.baseApi}/relationshipTypes/getCountMatrixForDashboarding/${prison.codeGouvernorat}/${prison.codePrison}`
    );
    return this.http.get<TotalByDay[]>(
      `${environment.baseApi}/relationshipTypes/getCountMatrixForDashboarding/${prison.codeGouvernorat}/${prison.codePrison}`
    );
  }

  saveSmsTiming(SmsTiming: SmsTiming): Observable<SmsTiming> {
    console.log(`${environment.baseApi}/messageTimings/create`);
    return this.http.post<SmsTiming>(
      `${environment.baseApi}/messageTimings/create`,
      SmsTiming
    );
  }

  getSmsTimingByTypeOfMsg(typeOfMsg: string): Observable<SmsTiming> {
    console.log(
      `${environment.baseApi}/messageTimings/findMaxIdByTypeOfMsg/${typeOfMsg}`
    );
    return this.http.get<SmsTiming>(
      `${environment.baseApi}/messageTimings/findMaxIdByTypeOfMsg/${typeOfMsg}`
    );
  }

  saveVerifiedPrisonerVisitor(
    prisonVisitors: PrisonerVisitor[],
    typeLettre: string
  ): Observable<PrisonerVisitor[]> {
    console.log(`${environment.baseApi}/updateStatutSMSToReady`);
    return this.http.post<PrisonerVisitor[]>(
      `${environment.baseApi}/relationshipTypes/updateStatutSMSToReady?statut=${typeLettre}`,
      prisonVisitors
    );
  }

  findByStatus(formValue: {
    prison: PrisonLocal;
    listeType: string;
    statutSMS: string;
    from: string;
    to: string;
  }): Observable<PrisonerVisitor[]> {
    console.log(
      `${environment.baseApi}/relationshipTypes/findByStatuses/${formValue.prison.codeGou}/${formValue.prison.codePr}/${formValue.listeType}/${formValue.statutSMS}?dateStart=${formValue.from}&dateEnd=${formValue.to}`
    );
    return this.http.get<
      PrisonerVisitor[]
    >(`${environment.baseApi}/relationshipTypes/findByStatuses/${formValue.prison.codeGou}/${formValue.prison.codePr}/
      ${formValue.listeType}/${formValue.statutSMS}?dateStart=${formValue.from}&dateEnd=${formValue.to}`);
  }

  findByStatusPdf(
    prison: PrisonLocal,
    listeType: string,
    statutSMS: string,
    from: string,
    to: string
  ): Observable<ArrayBuffer> {
    console.log(
      `${environment.baseApi}/relationshipTypes/findByStatusesPdf/${prison.codeGou}/${prison.codePr}/${listeType}/${statutSMS}?dateStart=${from}&dateEnd=${to}`
    );
    return this.http.get(
      `${environment.baseApi}/relationshipTypes/findByStatusesPdf/${prison.codeGou}/${prison.codePr}/
      ${listeType}/${statutSMS}?dateStart=${from}&dateEnd=${to}`,
      { responseType: "arraybuffer" }
    );
  }

  getAllPrisons(): Observable<Prison[]> {
    console.log(`${environment.baseApi}/prisons/all`);
    return this.http.get<Prison[]>(`${environment.baseApi}/prisons/all`);
  }

  trouverAmenPhoto(idOjet1: any): Observable<any> {
    return this.http.get<any>(
      `${environment.baseApi}/visit/trouverAmenPhoto/${idOjet1}`
    );
  }

  // 🔹 Méthode métier qui gère la photo (avec fallback et conversion base64)
  getPhoto(codeImage: string): Observable<string> {
    return this.trouverAmenPhoto(codeImage).pipe(
      map((photoData: any) => {
        if (photoData && photoData.result && photoData.result.image) {
          return "data:image/jpeg;base64," + photoData.result.image;
        } else {
          return "assets/cameraa.png";
        }
      }),
      catchError((err) => {
        console.error("Erreur lors de la récupération de la photo", err);
        return of("assets/cameraa.png");
      })
    );
  }

  // Sauvegarder une nouvelle sanction ou mettre à jour
  saveSanction(sanction: SanctionDto): Observable<SanctionDto> {
    return this.http.post<SanctionDto>(
      `${environment.baseApi}/sanctions/save`,
      sanction
    );
  }

  updateSanction(sanction: SanctionDto): Observable<SanctionDto> {
    return this.http.post<SanctionDto>(
      `${environment.baseApi}/sanctions/update`,
      sanction
    );
  }
  // Récupérer toutes les sanctions d’un prisonnier
  getSanctionsByPrisoner(prisonerId: string): Observable<SanctionDto[]> {
    return this.http.get<SanctionDto[]>(
      `${environment.baseApi}/sanctions/prisoner/${prisonerId}`
    );
  }

  // Sauvegarder une nouvelle sanction ou mettre à jour
  saveAudience(audience: AudienceDto): Observable<SanctionDto> {
    return this.http.post<SanctionDto>(
      `${environment.baseApi}/audiences/save`,
      audience
    );
  }

  // Récupérer toutes les sanctions d’un prisonnier
  getAudiencesByPrisoner(prisonerId: string): Observable<SanctionDto[]> {
    return this.http.get<SanctionDto[]>(
      `${environment.baseApi}/audiences/prisoner/${prisonerId}`
    );
  }

  // Récupérer toutes les hospitalisations d’un prisonnier
  getHospitalisationsByPrisoner(
    prisonerId: string
  ): Observable<HospitalisationDto[]> {
    return this.http.get<HospitalisationDto[]>(
      `${environment.baseApi}/hospitalisations/prisoner/${prisonerId}`
    );
  }

  // Sauvegarder une nouvelle hospitalisation ou mettre à jour
  saveHospitalisation(
    hospitalisation: HospitalisationDto
  ): Observable<HospitalisationDto> {
    return this.http.post<HospitalisationDto>(
      `${environment.baseApi}/hospitalisations/save`,
      hospitalisation
    );
  }

  // ✅ Mettre à jour une hospitalisation
  updateHospitalisation(
    id: number,
    hospitalisation: HospitalisationDto
  ): Observable<HospitalisationDto> {
    return this.http.put<HospitalisationDto>(
      `${environment.baseApi}/hospitalisations/update/${id}`,
      hospitalisation
    );
  }

  updateAudience(id: number, audience: AudienceDto): Observable<AudienceDto> {
    return this.http.put<AudienceDto>(
      `${environment.baseApi}/audiences/update/${id}`,
      audience
    );
  }

  // ✅ Supprimer une hospitalisation
  deleteHospitalisation(id: number): Observable<void> {
    return this.http.delete<void>(
      `${environment.baseApi}/hospitalisations/delete/${id}`
    );
  }

  // ✅ Supprimer une hospitalisation
  deleteAudience(id: number): Observable<void> {
    return this.http.delete<void>(
      `${environment.baseApi}/audiences/delete/${id}`
    );
  }

  // --- Hôpitaux ---
  getHospitals(): Observable<Hospital[]> {
    return this.http.get<Hospital[]>(
      `${environment.baseApi}/ref/sante/hospitals`
    );
  }

  // --- Médecins ---
  getMedecins(): Observable<Medecin[]> {
    return this.http.get<Medecin[]>(
      `${environment.baseApi}/ref/sante/medecins`
    );
  }

  // --- Spécialités ---
  getSpecialites(): Observable<Specialite[]> {
    return this.http.get<Specialite[]>(
      `${environment.baseApi}/ref/sante/specialites`
    );
  }

  // --- Etat Urgence ---
  getEtatUrgences(): Observable<EtatUrgence[]> {
    return this.http.get<EtatUrgence[]>(
      `${environment.baseApi}/ref/sante/etat-urgences`
    );
  }

  // --- Tribunaux ---
  getTribunaux(): Observable<Tribunal[]> {
    return this.http.get<Tribunal[]>(
      `${environment.baseApi}/ref/audience/tribunaux`
    );
  }

  // --- Types d'audience ---
  getTypesAudience(): Observable<TypesAudience[]> {
    return this.http.get<TypesAudience[]>(
      `${environment.baseApi}/ref/audience/types-audience`
    );
  }

  // --- Types de sanction ---
  getTypeSanctions(): Observable<TypeSanction[]> {
    return this.http.get<TypeSanction[]>(
      `${environment.baseApi}/ref/type-sanctions`
    );
  }

  // --- Raisons de sanction ---
  getRaisonSanctions(): Observable<RaisonSanction[]> {
    return this.http.get<RaisonSanction[]>(
      `${environment.baseApi}/ref/raison-sanctions`
    );
  }

  // --- Chambres ---
  getChambres(
    type: string,
    codeGouv: string,
    codePrison: string
  ): Observable<Chambre[]> {
    return this.http.get<Chambre[]>(
      `${environment.baseApi}/ref/chambre/search`,
      {
        params: {
          type: type,
          codeGouv: codeGouv,
          codePrison: codePrison,
        },
      }
    );
  }

  // ================= PRISON =================
  getAllPrisonsLocal(): Observable<PrisonLocal[]> {
    return this.http.get<PrisonLocal[]>(
      `${environment.baseApi}/gestion/prisons`
    );
  }
  getAllPrisonsByCoDGouEtCodPr(
    codeGouv: string,
    codePrison: string
  ): Observable<PrisonLocal[]> {
    return this.http.get<PrisonLocal[]>(
      `${environment.baseApi}/gestion/prisons/${codeGouv}/${codePrison}/prisons`
    );
  }
  getAllPrisonsLocalWithTotal(date: string): Observable<PrisonLocal[]> {
    return this.http.get<PrisonLocal[]>(
      `${environment.baseApi}/gestion/prisons/with-total/${date}`
    );
  }

  addPrison(prison: PrisonLocal): Observable<PrisonLocal> {
    return this.http.post<PrisonLocal>(
      `${environment.baseApi}/gestion/prisons`,
      prison
    );
  }

  deletePrison(id: number): Observable<void> {
    return this.http.delete<void>(
      `${environment.baseApi}/gestion/prisons/${id}`
    );
  }

  getPrisonsById(prisonId: number): Observable<PrisonLocal> {
    return this.http.get<PrisonLocal>(
      `${environment.baseApi}/gestion/prisons/${prisonId}/prisons`
    );
  }
  // ================= CENTRE =================
  getCentresByPrison(prisonId: number): Observable<Centre[]> {
    return this.http.get<Centre[]>(
      `${environment.baseApi}/gestion/prisons/${prisonId}/centres`
    );
  }
  getCentresByPrisonWithTotal(
    date: string,
    prisonId: number
  ): Observable<Centre[]> {
    return this.http.get<Centre[]>(
      `${environment.baseApi}/gestion/prisons/${prisonId}/centres/with-total/${date}`
    );
  }
  addCentre(centre: Centre): Observable<Centre> {
    return this.http.post<Centre>(
      `${environment.baseApi}/gestion/centres`,
      centre
    );
  }

  deleteCentre(id: number): Observable<void> {
    return this.http.delete<void>(
      `${environment.baseApi}/gestion/centres/${id}`
    );
  }

  // ================= COMPLEXE =================
  getComplexesByCentre(centreId: number): Observable<Complexe[]> {
    return this.http.get<Complexe[]>(
      `${environment.baseApi}/gestion/centres/${centreId}/complexes`
    );
  }
  getComplexesByCentreWithTotal(
    date: string,
    centreId: number
  ): Observable<Complexe[]> {
    return this.http.get<Complexe[]>(
      `${environment.baseApi}/gestion/centres/${centreId}/complexes/with-total/${date}`
    );
  }
  addComplexe(complexe: Complexe): Observable<Complexe> {
    return this.http.post<Complexe>(
      `${environment.baseApi}/gestion/complexes`,
      complexe
    );
  }

  deleteComplexe(id: number): Observable<void> {
    return this.http.delete<void>(
      `${environment.baseApi}/gestion/complexes/${id}`
    );
  }

  // ================= PAVILLON =================
  getPavillonsByComplexe(complexeId: number): Observable<Pavillon[]> {
    return this.http.get<Pavillon[]>(
      `${environment.baseApi}/gestion/complexes/${complexeId}/pavillons`
    );
  }
  getPavillonsByComplexeWithTotal(
    date: string,
    complexeId: number
  ): Observable<Pavillon[]> {
    return this.http.get<Pavillon[]>(
      `${environment.baseApi}/gestion/complexes/${complexeId}/pavillons/with-total/${date}`
    );
  }
  addPavillon(pavillon: Pavillon): Observable<Pavillon> {
    return this.http.post<Pavillon>(
      `${environment.baseApi}/gestion/pavillons`,
      pavillon
    );
  }

  deletePavillon(id: number): Observable<void> {
    return this.http.delete<void>(
      `${environment.baseApi}/gestion/pavillons/${id}`
    );
  }

  // ================= CHAMBRE =================
  getChambresByPavillon(pavillonId: number): Observable<Chambre[]> {
    return this.http.get<Chambre[]>(
      `${environment.baseApi}/gestion/pavillons/${pavillonId}/chambres`
    );
  }
  getChambresByPavillonWithTotal(
    date: string,
    pavillonId: number
  ): Observable<Chambre[]> {
    return this.http.get<Chambre[]>(
      `${environment.baseApi}/gestion/pavillons/${pavillonId}/chambres/with-total/${date}`
    );
  }
  addChambre(chambre: Chambre): Observable<Chambre> {
    return this.http.post<Chambre>(
      `${environment.baseApi}/gestion/chambres`,
      chambre
    );
  }

  deleteChambre(id: number): Observable<void> {
    return this.http.delete<void>(
      `${environment.baseApi}/gestion/chambres/${id}`
    );
  }

  // ================= Raisons Affectation Chambre =================
  getRaisonsAffectationChambre(): Observable<RaisonAffectationChambre[]> {
    return this.http.get<RaisonAffectationChambre[]>(
      `${environment.baseApi}/gestion/raisons-affectation`
    );
  }

  // ================= Raisons Affectation Chambre =================
  getCategoriesPrisonniers(): Observable<PrisonerCategory[]> {
    return this.http.get<PrisonerCategory[]>(
      `${environment.baseApi}/gestion/categories-prisonniers`
    );
  }

  // Créer une nouvelle assignation
  saveAssignmentChambre(dto: AssignmentChambre): Observable<AssignmentChambre> {
    return this.http.post<AssignmentChambre>(
      `${environment.baseApi}/assignment-chambre/save`,
      dto
    );
  }

  // Mettre à jour une assignation existante
  updateAssignmentChambre(
    dto: AssignmentChambre
  ): Observable<AssignmentChambre> {
    return this.http.put<AssignmentChambre>(
      `${environment.baseApi}/assignment-chambre/update/${dto.id}`,
      dto
    );
  }

  // Supprimer une assignation
  deleteAssignmentChambre(id: number): Observable<void> {
    return this.http.delete<void>(
      `${environment.baseApi}/assignment-chambre/delete/${id}`
    );
  }

  // Récupérer les assignations d’un prisonnier
  getAssignmentChambreByPrisoner(
    prisonerId: string
  ): Observable<AssignmentChambre[]> {
    return this.http.get<AssignmentChambre[]>(
      `${environment.baseApi}/assignment-chambre/prisoner/${prisonerId}`
    );
  }

  getAssignmentByPrisonerAndDate(
    prisonerId: string,
    dateParam: string
  ): Observable<AssignmentChambre> {
    return this.http.get<AssignmentChambre>(
      `${environment.baseApi}/assignment-chambre/findByPrisonerAndDate/${prisonerId}/${dateParam}`
    );
  }

  // Récupérer les assignations d’une chambre
  // getAssignmentsByPrisoner(prisonerId: string): Observable<AssignmentChambre[]> {
  //   return this.http.get<AssignmentChambre[]>(
  //     `${environment.baseApi}/assignment-chambre/prisoner/${prisonerId}`
  //   );
  // }

  // Vérifier si une période est disponible pour une chambre
  isPeriodAvailable(
    chambreId: number,
    dto: AssignmentChambre
  ): Observable<boolean> {
    return this.http.post<boolean>(
      `${environment.baseApi}/assignment-chambre/isPeriodAvailable/${chambreId}`,
      dto
    );
  }

  // ====================== ZONES ======================

  getAllZones(): Observable<SecurityZone[]> {
    return this.http.get<SecurityZone[]>(
      `${environment.baseApi}/gestion-security/zones`
    );
  }

  addZone(zone: SecurityZone): Observable<SecurityZone> {
    return this.http.post<SecurityZone>(
      `${environment.baseApi}/gestion-security/zones`,
      zone
    );
  }

  deleteZone(id: number): Observable<void> {
    return this.http.delete<void>(
      `${environment.baseApi}/gestion-security/zones/${id}`
    );
  }

  getZoneById(zoneId: number): Observable<SecurityZone> {
    return this.http.get<SecurityZone>(
      `${environment.baseApi}/gestion-security/zones/${zoneId}`
    );
  }

  // ====================== CENTRES ======================

  getCentersByZone(zoneId: number): Observable<SecurityCenter[]> {
    return this.http.get<SecurityCenter[]>(
      `${environment.baseApi}/gestion-security/zones/${zoneId}/centres`
    );
  }

  addCenter(center: SecurityCenter): Observable<SecurityCenter> {
    return this.http.post<SecurityCenter>(
      `${environment.baseApi}/gestion-security/centres`,
      center
    );
  }

  deleteCenter(id: number): Observable<void> {
    return this.http.delete<void>(
      `${environment.baseApi}/gestion-security/centres/${id}`
    );
  }
}
