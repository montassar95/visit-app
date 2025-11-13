import { Overlay } from "@angular/cdk/overlay";
import { Component, Inject, OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA } from "@angular/material";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { HospitalisationDto } from "../model/hospitalisationDto.model";
import { Hospital } from "../model/hospital.model";
import { Medecin } from "../model/medecin.model";
import { Specialite } from "../model/specialite.model";
import { EtatUrgence } from "../model/etatUrgence.model";

@Component({
  selector: "app-prisoner-hospitalisation",
  templateUrl: "./prisoner-hospitalisation.component.html",
  styleUrls: ["./prisoner-hospitalisation.component.scss"],
})
export class PrisonerHospitalisationComponent implements OnInit {
  prisonerForm: FormGroup;
  hospitalisationForm: FormGroup;
  hospitalisations: HospitalisationDto[] = [];
  photo: string;
  isLoading = false;
  hasError = false;

  hospitals: Hospital[] = [];
  medecins: Medecin[] = [];
  specialites: Specialite[] = [];
  etatUrgences: EtatUrgence[] = [];

  loading = false;
  errorMessage: string | null = null;
  editMode = false;
  editId: number | null = null;

  idPrisoner: string;

  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService,
    private overlay: Overlay,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.initForms();
    this.loadPrisoner();
    this.loadDropdowns();
  }

  private initForms() {
    this.prisonerForm = this.fb.group({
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
    });

    this.hospitalisationForm = this.fb.group({
      hospitalId: [null, Validators.required],
      specialiteId: [null, Validators.required],
      medecinId: [null, Validators.required],
      etatUrgenceId: [null, Validators.required],
      admissionDate: [null, Validators.required],
      dischargeDate: [null],
    });
  }

  private loadPrisoner() {
    const dialogData = this.data as { idPrisoner: string };
    this.idPrisoner = dialogData.idPrisoner;

    if (!this.idPrisoner) return;

    this.isLoading = true;
    this.prisonerVisitorService
      .getPrisonerFromPenal(this.idPrisoner)
      .subscribe({
        next: (data) => {
          this.isLoading = false;
          if (data) {
            this.prisonerForm.patchValue(data, { emitEvent: false });
            this.getPhoto(
              this.buildCodeImage(
                data.codeGouvernorat,
                data.codePrison,
                data.eventDate,
                data.codeResidance
              )
            );
            this.loadHospitalisations();
          }
        },
        error: () => {
          this.isLoading = false;
          this.hasError = true;
        },
      });
  }

  private loadDropdowns() {
    this.prisonerVisitorService
      .getHospitals()
      .subscribe((data) => (this.hospitals = data));
    this.prisonerVisitorService
      .getMedecins()
      .subscribe((data) => (this.medecins = data));
    this.prisonerVisitorService
      .getSpecialites()
      .subscribe((data) => (this.specialites = data));
    this.prisonerVisitorService
      .getEtatUrgences()
      .subscribe((data) => (this.etatUrgences = data));
  }

  private buildCodeImage(
    codeGouvernorat: string,
    codePrison: string,
    eventDate: any,
    codeResidance: string
  ): string {
    const yyyymmdd = eventDate
      ? new Date(eventDate).toISOString().slice(0, 10).replace(/-/g, "")
      : "";
    return `${codeGouvernorat}${codePrison}${yyyymmdd}${codeResidance}`;
  }

  getPhoto(codeImage: string) {
    this.prisonerVisitorService.trouverAmenPhoto(codeImage).subscribe({
      next: (photoData) => {
        if (photoData && photoData.result && photoData.result.image) {
          this.photo = "data:image/jpeg;base64," + photoData.result.image;
        } else {
          this.photo = "assets/cameraa.png";
        }
      },
      error: (err) => {
        console.error("Erreur lors de la récupération de la photo", err);
        this.photo = "assets/cameraa.png";
      },
    });
  }

  loadHospitalisations() {
    if (!this.idPrisoner) return;
    this.prisonerVisitorService
      .getHospitalisationsByPrisoner(this.idPrisoner)
      .subscribe({
        next: (data) => (this.hospitalisations = data),
        error: (err) => console.error("Erreur load hospitalisations", err),
      });
  }

  addHospitalisation() {
    if (!this.hospitalisationForm.valid || this.editMode) return;

    const prisoner = this.prisonerForm.value;
    const form = this.hospitalisationForm.value;

    const hospitalisation: HospitalisationDto = {
      prisonerId: prisoner.idPrisoner,
      firstName: prisoner.firstName,
      fatherName: prisoner.fatherName,
      grandFatherName: prisoner.grandFatherName,
      lastName: prisoner.lastName,
      codeNationalite: prisoner.codeNationalite,
      codeGouvernorat: prisoner.codeGouvernorat,
      codePrison: prisoner.codePrison,
      namePrison: prisoner.namePrison,
      codeResidance: prisoner.codeResidance,
      anneeResidance: prisoner.anneeResidance,
      dateDebutResidance: prisoner.eventDate,
      ...form,
    };

    this.errorMessage = null;

    this.prisonerVisitorService.saveHospitalisation(hospitalisation).subscribe({
      next: () => {
        this.loadHospitalisations();
        this.resetHospitalisationForm();
      },
      error: (err) => {
        console.error("Erreur save audience", err);
        if (err.error && err.error.message)
          this.errorMessage = err.error.message;
        else this.errorMessage = "Erreur serveur inconnue";
      },
    });
  }

  editHospitalisation(hosp: HospitalisationDto) {
    this.editMode = true;
    this.editId = hosp.id;
    this.hospitalisationForm.patchValue({
      hospitalId: hosp.hospitalId,
      specialiteId: hosp.specialiteId,
      medecinId: hosp.medecinId,
      etatUrgenceId: hosp.etatUrgenceId,
      admissionDate: hosp.admissionDate,
      dischargeDate: hosp.dischargeDate,
    });
  }

  updateHospitalisation() {
    if (!this.editId || !this.hospitalisationForm.valid) return;
    this.loading = true;

    const updated: HospitalisationDto = {
      ...this.hospitalisations.find((h) => h.id === this.editId),
      ...this.hospitalisationForm.value,
    };

    this.prisonerVisitorService
      .updateHospitalisation(this.editId, updated)
      .subscribe({
        next: () => {
          this.loadHospitalisations();
          this.resetHospitalisationForm();
          this.loading = false;
        },
        error: (err) => {
          this.loading = false;
          if (err.error && err.error.message)
            this.errorMessage = err.error.message;
          else this.errorMessage = "Erreur serveur inconnue";
          
        },
      });
  }

  deleteHospitalisation(hosp: HospitalisationDto) {
    if (!confirm("هل تريد حقا حذف هذا الإستشفاء؟")) return;

    this.prisonerVisitorService.deleteHospitalisation(hosp.id).subscribe({
      next: () => this.loadHospitalisations(),
      error: (err) => console.error("Erreur delete hospitalisation", err),
    });
  }

  resetHospitalisationForm() {
    this.hospitalisationForm.reset({
      hospitalId: null,
      specialiteId: null,
      medecinId: null,
      etatUrgenceId: null,
      admissionDate: null,
      dischargeDate: null,
    });
    this.editMode = false;
    this.editId = null;
    this.errorMessage = null;
  }

  cancelEdit() {
    this.resetHospitalisationForm();
  }
}
