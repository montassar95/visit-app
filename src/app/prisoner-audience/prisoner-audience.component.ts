import { Overlay } from "@angular/cdk/overlay";
import { Component, Inject, OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA } from "@angular/material";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { AudienceDto } from "../model/audienceDto.model";
import { Tribunal } from "../model/tribunal.model";
import { TypesAudience } from "../model/typesAudience.model";

@Component({
  selector: "app-prisoner-audience",
  templateUrl: "./prisoner-audience.component.html",
  styleUrls: ["./prisoner-audience.component.scss"],
})
export class PrisonerAudienceComponent implements OnInit {
  idPrisoner: string;
  type: number;

  prisonerForm: FormGroup;
  audienceForm: FormGroup;

  photo: string;
  isLoading = false;
  hasError = false;
  typesAudiences: TypesAudience[] = [];
  tribunaux: Tribunal[] = [];

  audiences: AudienceDto[] = [];

  // flags & messages (comme hospitalisation)
  loading = false;
  errorMessage: string | null = null;

  editMode = false;
  editId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService,
    private overlay: Overlay,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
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

    this.audienceForm = this.fb.group({
      dateAudience: [null, Validators.required],
      tribunalId: [null, Validators.required],
      typeAudienceId: [null ],
    });

    const dialogData = this.data as { idPrisoner: string };
    this.idPrisoner = dialogData.idPrisoner;

    if (this.idPrisoner) {
      this.isLoading = true;
      this.prisonerVisitorService
        .getPrisonerFromPenal(this.idPrisoner)
        .subscribe({
          next: (data) => {
            this.isLoading = false;
            if (data) {
              this.prisonerForm.patchValue(data, { emitEvent: false });
              const codeImage = this.buildCodeImage(
                data.codeGouvernorat,
                data.codePrison,
                data.eventDate,
                data.codeResidance
              );
              this.getPhoto(codeImage);
              this.loadAudiences();
            }
          },
          error: () => {
            this.isLoading = false;
            this.hasError = true;
          },
        });
    } else {
      this.prisonerForm.reset();
    }

    this.prisonerVisitorService
      .getTribunaux()
      .subscribe((data) => (this.tribunaux = data));
    this.prisonerVisitorService
      .getTypesAudience()
      .subscribe((data) => (this.typesAudiences = data));
  }

  private buildCodeImage(
    codeGouvernorat: string,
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

  // ---------------- Add (équivalent addHospitalisation) ----------------
  addAudience(): void {
    this.errorMessage = null;
    if (this.editMode) return; // empêcher add en mode édition
    if (!this.audienceForm.valid) return;

    const prisoner = this.prisonerForm.value;
    const f = this.audienceForm.value;

    const audience: AudienceDto = {
      // n'inclut pas id pour création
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
      dateAudience: f.dateAudience,
      tribunalId: f.tribunalId,
      typeAudienceId: f.typeAudienceId,
    };

    this.prisonerVisitorService.saveAudience(audience).subscribe({
      next: () => {
        this.loadAudiences();
        this.resetForm();
      },
      error: (err) => {
        console.error("Erreur save audience", err);
        if (err.error && err.error.message)
          this.errorMessage = err.error.message;
        else this.errorMessage = "Erreur serveur inconnue";
      },
    });
  }

  // ---------------- Edit (préparer le formulaire) ----------------
  editAudience(a: AudienceDto) {
    this.editMode = true;
    this.editId = a.id;
    this.audienceForm.patchValue({
      dateAudience: a.dateAudience,
      tribunalId: a.tribunalId,
      typeAudienceId: a.typeAudienceId,
    });
    // éventuellement scroller / focus sur le form si besoin
  }

  // ---------------- Update (équivalent updateHospitalisation) ----------------
  updateAudience(): void {
    this.errorMessage = null;
    if (!this.editMode || !this.editId) return;
    if (!this.audienceForm.valid) return;

    this.loading = true;

    const prisoner = this.prisonerForm.value;
    const f = this.audienceForm.value;

    // Construire DTO complet en prenant l'ancien en mémoire si besoin
    const base = this.audiences.find((a) => a.id === this.editId) || {};
    const updated: AudienceDto = {
      ...base,
      id: this.editId,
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
      dateAudience: f.dateAudience,
      tribunalId: f.tribunalId,
      typeAudienceId: f.typeAudienceId,
    };

    this.prisonerVisitorService.updateAudience(this.editId, updated).subscribe({
      next: () => {
        this.loadAudiences();
        this.resetForm();
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        console.error("Erreur lors de la mise à jour de la session", err);
        if (err.error && err.error.message)
          this.errorMessage = err.error.message;
        else this.errorMessage = "Erreur serveur inconnue";
      },
    });
  }

  // ---------------- Delete ----------------
  deleteAudience(id: number) {
    if (!confirm("هل تريد حذف هذه الجلسة؟")) return;
    this.prisonerVisitorService.deleteAudience(id).subscribe({
      next: () => this.loadAudiences(),
      error: (err) => console.error("Erreur delete audience", err),
    });
  }

  // ---------------- Reset / cancel ----------------
  cancelEdit() {
    this.resetForm();
  }

  resetForm() {
    this.editMode = false;
    this.editId = null;
    this.errorMessage = null;
    this.audienceForm.reset({
      dateAudience: null,
      tribunalId: null,
      typeAudienceId: null,
    });
    this.audienceForm.markAsPristine();
    this.audienceForm.markAsUntouched();
  }

  // ---------------- Load ----------------
  loadAudiences(): void {
    if (!this.idPrisoner) return;
    this.prisonerVisitorService
      .getAudiencesByPrisoner(this.idPrisoner)
      .subscribe({
        next: (data: AudienceDto[]) => (this.audiences = data || []),
        error: (err) => console.error("Erreur load audiences", err),
      });
  }

  // Méthode utilitaire similaire à hospitalisation reset (rafraîchir liste + vider form)
  resetAudienceForm(): void {
    this.loading = true;
    setTimeout(() => {
      this.loadAudiences();
      this.resetForm();
      this.loading = false;
    }, 400);
  }
}
