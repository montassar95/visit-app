import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA } from "@angular/material";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";

export interface DailyWorkDto {
  id?: number;
  prisonerId: string;
  firstName: string;
  fatherName: string;
  grandFatherName: string;
  lastName: string;
  typeWork?: string;
  typeExemption?: string;
  workDate: string;
  exemption: boolean;
}

@Component({
  selector: "app-prisoner-work",
  templateUrl: "./prisoner-work.component.html",
  styleUrls: ["./prisoner-work.component.scss"],
})
export class PrisonerWorkComponent implements OnInit {
  prisonerForm: FormGroup;
  workForm: FormGroup;
  photo: string;
  idPrisoner: string;

  dailyWorks: DailyWorkDto[] = [];
  editMode = false;
  editIndex: number | null = null;

  typesWork = ["إنتاج", "تعليم", "خدمات", "تدريب"]; // exemple de types de travail
  typesExemption = ["إعفاء طبي", "إعفاء مؤقت", "إعفاء دائم"]; // exemple

  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    // Formulaire détenu
    this.prisonerForm = this.fb.group({
      idPrisoner: [null, Validators.required],
      firstName: [null, Validators.required],
      fatherName: [null, Validators.required],
      grandFatherName: [null, Validators.required],
      lastName: [null, Validators.required],
    });

    // Formulaire travail
    this.workForm = this.fb.group({
      typeWork: [null, Validators.required],
      typeExemption: [null], // pour exemption
      workDate: [null, Validators.required],
      exemption: [false],
    });

    // Dynamique selon checkbox "exemption"
    this.workForm.get("exemption").valueChanges.subscribe((exempt: boolean) => {
      if (exempt) {
        this.workForm.get("typeWork").reset();
        this.workForm.get("typeWork").clearValidators();
        this.workForm.get("typeExemption").setValidators(Validators.required);
      } else {
        this.workForm.get("typeExemption").reset();
        this.workForm.get("typeExemption").clearValidators();
        this.workForm.get("typeWork").setValidators(Validators.required);
      }
      this.workForm.get("typeWork").updateValueAndValidity();
      this.workForm.get("typeExemption").updateValueAndValidity();
    });

    this.idPrisoner = this.data.idPrisoner;
    if (this.idPrisoner) {
      this.loadPrisoner();
      this.loadDailyWorks();
    }
  }

  loadPrisoner() {
    this.prisonerVisitorService
      .getPrisonerFromPenal(this.idPrisoner)
      .subscribe({
        next: (data) => {
          if (data) {
            this.prisonerForm.patchValue(data);
            this.loadPhoto(data);
          }
        },
        error: (err) => console.error(err),
      });
  }

  loadPhoto(data: any) {
    const codeImage = `${data.codeGouvernorat}${data.codePrison}${data.eventDate}${data.codeResidance}`;
    this.prisonerVisitorService.trouverAmenPhoto(codeImage).subscribe({
      next: (photoData) => {
        if (photoData.result.image) {
          this.photo = "data:image/jpeg;base64," + photoData.result.image;
        } else {
          this.photo = "assets/cameraa.png";
        }
      },
      error: () => (this.photo = "assets/cameraa.png"),
    });
  }

  addWork() {
    if (!this.workForm.valid) return;

    const prisoner = this.prisonerForm.value;
    const f = this.workForm.value;

    const work: DailyWorkDto = {
      prisonerId: prisoner.idPrisoner,
      firstName: prisoner.firstName,
      fatherName: prisoner.fatherName,
      grandFatherName: prisoner.grandFatherName,
      lastName: prisoner.lastName,
      typeWork: f.exemption ? null : f.typeWork,
      typeExemption: f.exemption ? f.typeExemption : null,
      workDate: f.workDate,
      exemption: f.exemption,
    };

    if (this.editMode && this.editIndex !== null) {
      this.dailyWorks[this.editIndex] = work;
    } else {
      this.dailyWorks.push(work);
    }

    this.resetForm();
  }

  editWork(index: number) {
    const work = this.dailyWorks[index];
    this.editMode = true;
    this.editIndex = index;
    this.workForm.patchValue({
      typeWork: work.typeWork,
      typeExemption: work.typeExemption,
      workDate: work.workDate,
      exemption: work.exemption,
    });
  }

  deleteWork(index: number) {
    this.dailyWorks.splice(index, 1);
    if (this.editIndex === index) this.resetForm();
  }

  resetForm() {
    this.editMode = false;
    this.editIndex = null;
    this.workForm.reset({
      typeWork: null,
      typeExemption: null,
      workDate: null,
      exemption: false,
    });
  }

  loadDailyWorks() {
    // Appel service si tu veux récupérer depuis backend
    // Exemple: this.dailyWorks = this.prisonerVisitorService.getDailyWorks(this.idPrisoner);
  }
}
