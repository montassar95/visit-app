import { Overlay } from "@angular/cdk/overlay";
import { Component, Inject, OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { MatDialog, MAT_DIALOG_DATA } from "@angular/material";
import { ActivatedRoute } from "@angular/router";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
interface Visitor {
  firstName: string;
  fatherName: string;
  grandFatherName: string;
  lastName: string;
  phone: string;
  relationship: string;
  visitType: string;
  visitDateTime: string;
}

interface Prison {
  codeGouvernorat: string;
  codePrison: string;
  name: string;
}
@Component({
  selector: "app-prisoner-reception",
  templateUrl: "./prisoner-reception.component.html",
  styleUrls: ["./prisoner-reception.component.scss"],
})
export class PrisonerReceptionComponent implements OnInit {
  idPrisoner: string;
  prisonerForm: FormGroup;
  visitorForm: FormGroup;
  visitors: Visitor[] = [];
  editingIndex: number = null;

  photo: string;

  relationshipList = [
    "الأم",
    "الأب",
    "الأخ",
    "الأخت",
    "الإبن",
    "الإبنة",
    "الزوجة",
    "الزوج",
    "الخال",
    "الخالة",
    "الجد",
    "الجدة",
    "العم",
    "العمة",
    "الصهر",
    "الحفيد",
    "الحفيدة",
    "ترخيص",
    "مضمون ولادة",
    "بطاقة تعريف مدرسية",
  ];

  visitTypeList = ["زيارة عائلية", "زيارة رسمية", "زيارة طبية"];
  currentDateTime: string;

  prison: Prison = { codeGouvernorat: null, codePrison: null, name: null };

  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService,
    private activatedRoute: ActivatedRoute,
    private dialog: MatDialog,
    private overlay: Overlay,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
   this.currentDateTime = this.getCurrentDateTimeFormatted();

    // ➕ Prisoner form
        this.prisonerForm = this.prisonerVisitorService.createPrisonerForm();

    // ➕ Visitor form
    this.visitorForm = this.fb.group({
      firstName: [null, Validators.required],
      fatherName: [null, Validators.required],
      grandFatherName: [null, Validators.required],
      lastName: [null, Validators.required],
      phone: [null, Validators.required],
      relationship: [null, Validators.required],
      visitType: [null, Validators.required],
      visitDateTime: [null],
    });

    // Récupérer idPrisoner depuis les données du dialog
    const dialogData = this.data as { idPrisoner: string };
    this.idPrisoner = dialogData.idPrisoner;

    if (this.idPrisoner) {
      this.prisonerVisitorService
        .getPrisonerFromPenal(this.idPrisoner)
        .subscribe({
          next: (data) => {
            if (data) {
              this.prisonerForm.patchValue(data, { emitEvent: false });
              const codeImage = this.prisonerVisitorService.buildCodeImage(
                data.codeGouvernorat,
                data.codePrison,
                data.eventDate,
                data.codeResidance
              );
              this.prisonerVisitorService
                .getPhoto(codeImage)
                .subscribe((img) => {
                  this.photo = img;
                });
            }
          },
          error: () => {},
        });
    }
  }
getCurrentDateTimeFormatted(): string {
  const now = new Date();

  const yyyy = now.getFullYear();
  const MM = String(now.getMonth() + 1).padStart(2, '0'); // Mois commence à 0
  const dd = String(now.getDate()).padStart(2, '0');

  const HH = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');

  return `${HH}:${mm}  ${yyyy}/${MM}/${dd} `;
}

// Exemple d'utilisation

  saveVisitor() {
     this.currentDateTime = this.getCurrentDateTimeFormatted();
    if (this.visitorForm.invalid) return;

    const visitorData: Visitor = {
      ...this.visitorForm.value,
      visitDateTime: new Date().toISOString(), // date/heure système
    };

    if (this.editingIndex !== null) {
      this.visitors[this.editingIndex] = visitorData;
      this.editingIndex = null;
    } else {
      this.visitors.push(visitorData);
    }

    this.resetForm();
  }

  editVisitor(index: number) {
    
    this.editingIndex = index;
    this.visitorForm.patchValue(this.visitors[index]);
  }

  deleteVisitor(index: number) {
     
    this.visitors.splice(index, 1);
    if (this.editingIndex === index) this.resetForm();
  }

  resetForm() {
     this.currentDateTime = this.getCurrentDateTimeFormatted();
    this.visitorForm.reset({ visitDateTime: this.currentDateTime });
    this.editingIndex = null;
  }

  updateVisitor() {
     
    this.saveVisitor();
  }
}
