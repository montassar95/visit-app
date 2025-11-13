import { Overlay } from "@angular/cdk/overlay";
import { Component, Inject, OnInit } from "@angular/core";
import {
  FormGroup,
  FormBuilder,
  Validators,
  ValidatorFn,
  AbstractControl,
  FormArray,
} from "@angular/forms";
import { MatDialog, MAT_DIALOG_DATA } from "@angular/material";
import { ActivatedRoute } from "@angular/router";
import { tap, filter, switchMap } from "rxjs/operators";
import Swal from "sweetalert2";

import { CalendarComponent } from "../calendar/calendar.component";
import { Prison } from "../model/prison.model";
import { PrisonerVisitor } from "../model/prisoner-visitor.model";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { Visitor } from "../model/visitor.model";
import { SecurityCenter } from "../model/securityCenter.model";
import { SecurityZone } from "../model/securityZone.model";
import { MatDialogRef } from "@angular/material/dialog"; // ✅ corrige l'import
import { EventSMS } from "../model/eventSMS.model";
@Component({
  selector: "app-prisoner-depot",
  templateUrl: "./prisoner-depot.component.html",
  styleUrls: ["./prisoner-depot.component.scss"],
})
export class PrisonerDepotComponent implements OnInit {
  idPrisoner: string;
  visitorForm: FormGroup;
  prisonerForm: FormGroup;
  selectedDay: string;
  selectedTime: string;
  visitors: Visitor[] = [];
  prison: Prison = { codeGouvernorat: null, codePrison: null, name: null }; // Initialize the object;
  type: string;
  titre: String;

  isEmptyListAmen: boolean;
  isLoading: boolean;
  hasError = false;
  photo: string;
  showVisitorPopup = false;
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

  filteredCenters: string[] = [];

  editingIndex: number = null;

  // Remplace visitors

  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService,
    private activatedRoute: ActivatedRoute,
    private dialog: MatDialog,
    private overlay: Overlay,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<PrisonerDepotComponent> // ✅ ajoute cette ligne
  ) {}

  ngOnInit(): void {
   this.prisonerForm = this.prisonerVisitorService.createPrisonerForm();

    this.visitorForm = this.fb.group({
      firstName: [null, Validators.required],
      fatherName: [null, Validators.required],
      grandFatherName: [null, Validators.required],
      lastName: [null, Validators.required],
      phone: [null, Validators.required],
      relationship: [null, Validators.required],
    });
    // Charger toutes les zones depuis la base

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
          error: () => {
            this.isLoading = false;
            this.hasError = true;
          },
        });
    } else {
      this.prisonerForm.reset();
    }
    
  }

  saveVisitor() {
    if (this.visitorForm.invalid) {
      Swal.fire("خطأ", "الرجاء التثبت من جميع الخانات قبل الحفظ", "warning");
      return;
    }

    const visitorData = { ...this.visitorForm.value };

    if (this.editingIndex !== null) {
      // 🔄 Modification
      this.visitors[this.editingIndex] = visitorData;
      this.editingIndex = null;
      Swal.fire("تم التعديل", "تم تعديل بيانات القريب بنجاح", "success");
    } else {
      // ➕ Ajout
      this.visitors.push(visitorData);
      Swal.fire("تم الإضافة", "تمت إضافة القريب في القائمة       ", "success");
    }

    this.resetForm();
  }

  editVisitor(index: number) {
    this.editingIndex = index;
    this.visitorForm.patchValue(this.visitors[index]);
  }

  deleteVisitor(index: number) {
    Swal.fire({
      title: "تأكيد الحذف",
      text: "هل تريد حذف هذا القريب؟",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "نعم، احذف",
      cancelButtonText: "إلغاء",
    }).then((result) => {
      if (result.isConfirmed) {
        this.visitors.splice(index, 1);
        if (this.editingIndex === index) this.resetForm();
        Swal.fire("تم الحذف", "تم حذف القريب بنجاح", "success");
      }
    });
  }

  resetForm() {
    this.visitorForm.reset();
    this.editingIndex = null;
  }

  // cancel() {
  //   // Affiche confirmation avant fermeture
  //   Swal.fire({
  //     icon: "question",
  //     title: "هل أنت متأكد من الإلغاء؟",
  //     showCancelButton: true,
  //     confirmButtonText: "نعم",
  //     cancelButtonText: "لا",
  //   }).then((result) => {
  //     if (result.isConfirmed) {
  //       this.dialogRef.close("cancelled");
  //     }
  //     // sinon ne rien faire => popup reste ouverte
  //   });
  // }
  exit() {
    if (!this.visitors || this.visitors.length === 0) {
      // Pas de visiteurs → sortie directe
      this.dialogRef.close("exited");
    } else {
      // Il y a des visiteurs → on appelle save() qui gère la confirmation
      this.save();
    }
  }

  save() {
    // Vérification de validité du formulaire du prisonnier
    if (this.prisonerForm.invalid) {
      Swal.fire({
        icon: "warning",
        title: "تحذير",
        text: "يرجى ملء جميع الحقول المطلوبة الخاصة بالسجين قبل الحفظ",
      });
      return;
    }

    // Confirmation avant sauvegarde
    Swal.fire({
      icon: "question",
      title: "هل تريد تسجيل قبل خروج؟",
      showCancelButton: true,
      confirmButtonText: "نعم",
      cancelButtonText: "لا",
    }).then((result) => {
      if (result.isConfirmed) {
        // Construction de l’objet PrisonerVisitor
        const prisonerVisitor: PrisonerVisitor = {
          idPrisoner: this.prisonerForm.value.idPrisoner,
          idAccount: "admin",
          firstName: this.prisonerForm.value.firstName,
          fatherName: this.prisonerForm.value.fatherName,
          grandFatherName: this.prisonerForm.value.grandFatherName,
          lastName: this.prisonerForm.value.lastName,
          codeGouvernorat: this.prisonerForm.value.codeGouvernorat,
          codePrison: this.prisonerForm.value.codePrison,
          namePrison: this.prisonerForm.value.namePrison,
          codeResidance: this.prisonerForm.value.codeResidance,
          anneeResidance: this.prisonerForm.value.anneeResidance,
          statutResidance: this.prisonerForm.value.statutResidance,
          etat: this.prisonerForm.value.etat,
          situation: null,
          codeNationalite: this.prisonerForm.value.codeNationalite,
          nationalite: null,
          day: this.prisonerForm.value.day,
          time: this.prisonerForm.value.time,
          visitorsDto: this.visitors,
          statutSMS: null,
          eventDate: this.prisonerForm.value.eventDate,
          centre: this.prisonerForm.value.centre,
          salle: this.prisonerForm.value.salle,
          motifLiberation: null,
          dateLiberation: null,
          statutFermer: null,
          nombreMutation: null,
          chambreNom: null,
          pavillonNom: null,
          complexeNom: null,
          centreNom: null,
          prisonNom: null,
          endDate: null,
          prisonOrig: null,
        };

        console.log("📦 Objet PrisonerVisitor envoyé :", prisonerVisitor);

        this.isLoading = true;
        this.prisonerVisitorService
          .savePrisonerVisitor(prisonerVisitor)
          .subscribe(
            (prVisi) => {
              this.isLoading = false;
              console.log("submiti");
              Swal.fire({
                position: "center",
                icon: "success",
                title: "تم التسجيل بنجاح",
                showConfirmButton: false,
                timer: 1300,
              });
              this.dialogRef.close("saved");
            },
            (err) => {
              this.isLoading = false;
              Swal.fire({
                icon: "error",
                title: "خطأ!",
                text: " لم يتم التسجيل",
                showConfirmButton: false,
                timer: 1500,
              });
            }
          );
      } else {
        this.dialogRef.close("cancelled");
      }
      // sinon ne rien faire, l'utilisateur reste dans la popup
    });
  }
 
}
