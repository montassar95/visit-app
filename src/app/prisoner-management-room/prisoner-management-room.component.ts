import { Component, EventEmitter, Inject, OnInit, Output } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from "@angular/material/dialog";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { AssignmentChambre } from "../model/assignmentChambre.model";
import { Centre } from "../model/centre.model";
import { Complexe } from "../model/complexe.model";
import { Pavillon } from "../model/pavillon.model";
import { Chambre } from "../model/chambre.model";
import { PrisonLocal } from "../model/prisonLocal.model";
import { PrisonerCategory } from "../model/prisonerCategory.model";
import { RaisonAffectationChambre } from "../model/raisonAffectationChambre .model";
import Swal from "sweetalert2";

@Component({
  selector: "app-prisoner-management-room",
  templateUrl: "./prisoner-management-room.component.html",
  styleUrls: ["./prisoner-management-room.component.scss"],
})
export class PrisonerManagementRoomComponent implements OnInit {
  idPrisoner: string;
  prisonerForm: FormGroup;
  roomForm: FormGroup;
  photo: string;
  hasError: boolean = false;
  isLoading: boolean = false;

  prisons: PrisonLocal[] = [];
  centres: Centre[] = [];
  complexes: Complexe[] = [];
  pavilions: Pavillon[] = [];
  rooms: Chambre[] = [];
  categories: PrisonerCategory[] = [];
  reasons: RaisonAffectationChambre[] = [];
  assignments: AssignmentChambre[] = [];

  editingAssignment: AssignmentChambre = null;
  hasChanges: boolean = false;

  colors = ["#cefad6ff", "#cadcffff", "#ffeccfff"]; // vert doux, bleu clair, beige clair
  rowColors: string[] = [];
  colorIndex = 0;
  showLocationFields = false; // contrôle affichage résidence
  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService,
    private dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<PrisonerManagementRoomComponent> // ✅ ajoute cette ligne
  ) {}

  ngOnInit(): void {
    this.initForms();
    this.loadPrisons();
    this.loadCategoriesAndReasons();
    this.prisonerForm = this.prisonerVisitorService.createPrisonerForm();

    if (this.data.idPrisoner) {
      this.idPrisoner = this.data.idPrisoner;
      this.loadPrisonerData(this.idPrisoner);
      this.loadAssignments(this.idPrisoner);
    }

    // Hiérarchie dynamique
    this.roomForm.get("prison").valueChanges.subscribe((id: any) => {
      const prisonId = Number(id);
      this.centres = [];
      this.complexes = [];
      this.pavilions = [];
      this.rooms = [];
      this.roomForm.patchValue({
        center: null,
        complex: null,
        pavilion: null,
        room: null,
      });
      if (prisonId) this.loadCentres(prisonId);
    });

    this.roomForm.get("center").valueChanges.subscribe((id: any) => {
      const centreId = Number(id);
      this.complexes = [];
      this.pavilions = [];
      this.rooms = [];
      this.roomForm.patchValue({ complex: null, pavilion: null, room: null });
      if (centreId) this.loadComplexes(centreId);
    });

    this.roomForm.get("complex").valueChanges.subscribe((id: any) => {
      const complexeId = Number(id);
      this.pavilions = [];
      this.rooms = [];
      this.roomForm.patchValue({ pavilion: null, room: null });
      if (complexeId) this.loadPavillons(complexeId);
    });

    this.roomForm.get("pavilion").valueChanges.subscribe((id: any) => {
      const pavillonId = Number(id);
      this.rooms = [];
      this.roomForm.patchValue({ room: null });
      if (pavillonId) this.loadChambres(pavillonId);
    });
  }
  onReasonChange(event: any): void {
    const selectedId = event.target.value;
    const selectedReason = this.reasons.find((r) => r.id == selectedId);

    if (
      selectedReason &&
      selectedReason.type === "O" &&
      !selectedReason.typeMouvement
    ) {
      this.showLocationFields = true;
    } else {
      this.showLocationFields = false;
    }
  }

  initForms() {
    this.roomForm = this.fb.group({
      prison: [null, Validators.required],
      center: [null],
      complex: [null],
      pavilion: [null],
      room: [null],
      category: [null],
      reason: [null, Validators.required],
      startDate: [null, Validators.required],
      endDate: [null],
    });
  }
  loadPrisons() {
    this.prisonerVisitorService
      .getAllPrisonsByCoDGouEtCodPr(
        this.prisonerVisitorService.getPrison().codeGouvernorat,
        this.prisonerVisitorService.getPrison().codePrison
      )
      .subscribe({
        next: (data) => {
          console.log("Données des prisons reçues :", data);
          this.prisons = data;

          // Si une seule prison est retournée, sélectionner et désactiver
          if (this.prisons.length === 1) {
            const defaultPrison = this.prisons[0];
            this.roomForm.patchValue({ prison: defaultPrison.id });
            this.roomForm.get("prison").disable();

            // Charger directement le centre associé
            this.loadCentres(defaultPrison.id);
          } else {
            // Sinon activer le select
            this.roomForm.get("prison").enable();
          }
        },
        error: (err) => console.error("Erreur chargement prisons", err),
      });
  }

  loadCategoriesAndReasons() {
    this.prisonerVisitorService.getCategoriesPrisonniers().subscribe({
      next: (data) => (this.categories = data),
    });
    this.prisonerVisitorService.getRaisonsAffectationChambre().subscribe({
      next: (data) => (this.reasons = data),
    });
  }

  // loadCentres(prisonId: number) {
  //   this.prisonerVisitorService.getCentresByPrison(prisonId).subscribe({
  //     next: (data) => (this.centres = data),
  //     error: (err) => console.error(err),
  //   });
  // }
  loadCentres(prisonId: number) {
    this.prisonerVisitorService.getCentresByPrison(prisonId).subscribe({
      next: (data) => {
        this.centres = data;

        // Vérifier si la liste ne contient qu'un seul centre "الافتراضي"
        if (this.centres.length === 1) {
          const defaultCentre = this.centres[0];
          // Sélection automatique
          this.roomForm.patchValue({ center: defaultCentre.id });
          // Désactiver le select
          this.roomForm.get("center").disable();
          // Charger directement les complexes
          this.loadComplexes(defaultCentre.id);
        } else {
          // Sinon activer le select
          this.roomForm.get("center").enable();
        }
      },
      error: (err) => console.error(err),
    });
  }

  // loadComplexes(centreId: number) {
  //   this.prisonerVisitorService.getComplexesByCentre(centreId).subscribe({
  //     next: (data) => (this.complexes = data),
  //     error: (err) => console.error(err),
  //   });
  // }
  loadComplexes(centreId: number) {
    this.prisonerVisitorService.getComplexesByCentre(centreId).subscribe({
      next: (data) => {
        this.complexes = data;

        // Vérifier si la liste ne contient qu'un seul complexe "الافتراضي"
        if (this.complexes.length === 1) {
          const defaultComplex = this.complexes[0];
          // Sélection automatique
          this.roomForm.patchValue({ complex: defaultComplex.id });
          // Désactiver le select
          this.roomForm.get("complex").disable();
          // Charger directement les pavillons
          this.loadPavillons(defaultComplex.id);
        } else {
          // Sinon activer le select
          this.roomForm.get("complex").enable();
        }
      },
      error: (err) => console.error(err),
    });
  }

  // loadPavillons(complexeId: number) {
  //   this.prisonerVisitorService.getPavillonsByComplexe(complexeId).subscribe({
  //     next: (data) => (this.pavilions = data),
  //     error: (err) => console.error(err),
  //   });
  // }
  loadPavillons(complexeId: number) {
    this.prisonerVisitorService.getPavillonsByComplexe(complexeId).subscribe({
      next: (data) => {
        this.pavilions = data;

        // Vérifier si la liste ne contient qu'un seul pavillon "الافتراضي"
        if (this.pavilions.length === 1) {
          const defaultPavilion = this.pavilions[0];
          // Sélection automatique
          this.roomForm.patchValue({ pavilion: defaultPavilion.id });
          // Désactiver le select
          this.roomForm.get("pavilion").disable();
          // Charger directement les chambres
          this.loadChambres(defaultPavilion.id);
        } else {
          // Sinon activer le select
          this.roomForm.get("pavilion").enable();
        }
      },
      error: (err) => console.error(err),
    });
  }
  loadChambres(pavillonId: number) {
    this.prisonerVisitorService.getChambresByPavillon(pavillonId).subscribe({
      next: (data) => (this.rooms = data),
      error: (err) => console.error(err),
    });
  }

  // loadPrisonerData(idPrisoner: string) {
  //   this.prisonerVisitorService.getPrisonerFromPenal(idPrisoner).subscribe({
  //     next: (data) => {
  //       if (data) {
  //         this.prisonerForm.patchValue(data);
  //         const codeImage = this.prisonerVisitorService.buildCodeImage(
  //           data.codeGouvernorat,
  //           data.codePrison,
  //           data.eventDate,
  //           data.codeResidance
  //         );
  //         this.prisonerVisitorService
  //           .getPhoto(codeImage)
  //           .subscribe((img) => (this.photo = img));
  //       }
  //     },
  //   });
  // }
  loadPrisonerData(idPrisoner: string) {
    this.isLoading = true;
    this.hasError = false;
    this.photo = null;

    this.prisonerVisitorService.getPrisonerFromPenal(idPrisoner).subscribe({
      next: (data) => {
        if (data) {
          this.prisonerForm.patchValue(data);

          const codeImage = this.prisonerVisitorService.buildCodeImage(
            data.codeGouvernorat,
            data.codePrison,
            data.eventDate,
            data.codeResidance
          );

          // Charger la photo AVANT d'enlever isLoading => affichage plus fluide
          this.prisonerVisitorService.getPhoto(codeImage).subscribe({
            next: (img) => {
              this.photo = img;
              this.isLoading = false;
            },
            error: () => {
              this.photo = null;
              this.isLoading = false;
            },
          });
        } else {
          this.isLoading = false;
        }
      },
      error: () => {
        this.hasError = true;
        this.isLoading = false;
      },
    });
  }

  loadAssignments(idPrisoner: string) {
    this.prisonerVisitorService
      .getAssignmentChambreByPrisoner(idPrisoner)
      .subscribe({
        next: (data) => {
          this.assignments = data;
          this.generateRowColors(); // ✅ Ajouté ici
        },
        error: (err) => console.error(err),
      });
  }
  exit() {
    if (this.hasChanges) {
      this.dialogRef.close({ action: "refresh" });
    } else {
      this.dialogRef.close({ action: "exit" });
    }
  }

  saveAssignment() {
    if (this.roomForm.invalid) {
      Swal.fire({
        icon: "warning",
        title: "الرجاء التحقق من البيانات",
        text: "يجب ملء جميع الحقول المطلوبة قبل الحفظ.",
        confirmButtonText: "موافق",
      });
      return;
    }

    const formValue = this.roomForm.value;
    const assignment: AssignmentChambre = {
      prisonerId: this.idPrisoner,
      centreId: +formValue.center,
      complexId: +formValue.complex,
      pavillonId: +formValue.pavilion,
      chambreId: +formValue.room,
      prisonerCategoryId: +formValue.category,
      raisonAffectationId: +formValue.reason,
      startDate: formValue.startDate,
      endDate: formValue.endDate,
    };

    if (this.editingAssignment) {
      const isRealLast = !this.editingAssignment.endDate; // ✅ c'est la vraie affectation active (actuelle)
      assignment.id = this.editingAssignment.id;
      this.prisonerVisitorService
        .updateAssignmentChambre(assignment)
        .subscribe({
          next: (updated) => {
            this.hasChanges = true; // ✅ marquer modification
            this.loadAssignments(this.idPrisoner);
            this.resetForm();

            Swal.fire({
              icon: "success",
              title: "تم التحديث بنجاح",
              showConfirmButton: false,
              timer: 1500,
            });
          },
          error: () => {
            Swal.fire("خطأ", "حدث خطأ أثناء التحديث", "error");
          },
        });
    } else {
      this.prisonerVisitorService.saveAssignmentChambre(assignment).subscribe({
        next: (saved) => {
          this.hasChanges = true; // ✅ marquer modification
          this.loadAssignments(this.idPrisoner);
          this.resetForm();

          Swal.fire({
            icon: "success",
            title: "تم الحفظ بنجاح",
            showConfirmButton: false,
            timer: 1800,
          });
        },
        error: () => {
          Swal.fire("خطأ", "حدث خطأ أثناء الحفظ", "error");
        },
      });
    }
  }

  deleteAssignment(a: AssignmentChambre) {
    Swal.fire({
      title: "هل تريد حذف التعيين؟",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "نعم، احذف",
      cancelButtonText: "إلغاء",
    }).then((result) => {
      if (result.isConfirmed) {
        this.prisonerVisitorService.deleteAssignmentChambre(a.id).subscribe({
          next: () => {
            this.hasChanges = true; // ✅ marquer modification
            this.loadAssignments(this.idPrisoner);
            Swal.fire({
              icon: "success",
              title: "تم الحذف بنجاح",
              showConfirmButton: false,
              timer: 1200,
            });
            //this.dialogRef.close("refresh"); // ✅
          },
          error: () => {
            Swal.fire("خطأ", "تعذر حذف التعيين", "error");
          },
        });
      }
    });
  }
  // saveAssignment() {
  //   console.log(this.roomForm);
  //   if (this.roomForm.invalid) {
  //     console.log("invalid")
  //     return;
  //   }
  //   else {
  //     console.log("valid")
  //   }

  //   const formValue = this.roomForm.value;
  //   const assignment: AssignmentChambre = {
  //     prisonerId: this.idPrisoner,
  //     centreId: +formValue.center,
  //     complexId: +formValue.complex,
  //     pavillonId: +formValue.pavilion,
  //     chambreId: +formValue.room,
  //     prisonerCategoryId: +formValue.category,
  //     raisonAffectationId: +formValue.reason,
  //     startDate: formValue.startDate,
  //     endDate: formValue.endDate,

  //   };

  //   if (this.editingAssignment) {
  //      ;
  //     console.log(assignment);
  //     assignment.id = this.editingAssignment.id;
  //     this.prisonerVisitorService
  //       .updateAssignmentChambre(assignment)
  //       .subscribe({
  //         next: (updated) => {
  //           this.loadAssignments(this.idPrisoner);
  //           this.resetForm();
  //         },
  //       });
  //   } else {
  //     console.log(assignment);
  //     this.prisonerVisitorService.saveAssignmentChambre(assignment).subscribe({
  //       next: (saved) => {
  //         this.loadAssignments(this.idPrisoner);
  //         this.resetForm();
  //       },
  //     });
  //   }
  // }

  editAssignment(a: AssignmentChambre) {
    this.resetForm();
    this.editingAssignment = a;

    // Charger toute la hiérarchie en ordre avant d’appliquer patchValue
    this.loadCentres(a.prisonId);
    this.loadComplexes(a.centreId);
    this.loadPavillons(a.complexId);
    this.loadChambres(a.pavillonId);

    // attendre un petit délai le temps que les listes soient chargées
    // setTimeout(() => {
    this.roomForm.patchValue({
      prison: a.prisonId,
      center: a.centreId,
      complex: a.complexId,
      pavilion: a.pavillonId,
      room: a.chambreId,
      category: a.prisonerCategoryId,
      reason: a.raisonAffectationId,
      startDate: a.startDate,
      endDate: a.endDate,
    });
    // }, 400); // délai de 0.4s
  }

  // deleteAssignment(a: AssignmentChambre) {
  //   if (!confirm("هل تريد حذف التعيين؟")) return;
  //   this.prisonerVisitorService.deleteAssignmentChambre(a.id).subscribe({
  //     next: () => this.loadAssignments(this.idPrisoner),
  //     error: (err) => console.error(err),
  //   });
  // }

  resetForm() {
    // Réactiver tous les selects
    this.roomForm.get("prison").enable();
    this.roomForm.get("center").enable();
    this.roomForm.get("complex").enable();
    this.roomForm.get("pavilion").enable();
    this.roomForm.get("room").enable();

    // Vider les listes hiérarchiques
    this.centres = [];
    this.complexes = [];
    this.pavilions = [];
    this.rooms = [];

    // Réinitialiser le formulaire
    this.roomForm.reset();

    // Réinitialiser l'édition
    this.editingAssignment = null;
  }

  get showCenterSelect(): boolean {
    return !(this.centres.length === 1);
  }

  get showComplexSelect(): boolean {
    return !(this.complexes.length === 1);
  }

  get showPavilionSelect(): boolean {
    return !(this.pavilions.length === 1);
  }

  generateRowColors() {
    this.rowColors = [];
    this.colorIndex = 0;
    for (let i = 0; i < this.assignments.length; i++) {
      this.rowColors.push(this.getRowColor(i));
    }
  }
  getRowColor(index: number): string {
    if (index === 0) return this.colors[0];

    const current = this.assignments[index];
    const previous = this.assignments[index - 1];

    const sameChambre =
      current.namePrison === previous.namePrison &&
      current.centreName === previous.centreName &&
      current.complexeName === previous.complexeName &&
      current.pavillonName === previous.pavillonName &&
      current.chambreName === previous.chambreName;

    if (sameChambre) {
      // même chambre → même couleur
      return this.rowColors[index - 1];
    } else {
      // nouvelle chambre → nouvelle couleur (alternance)
      this.colorIndex = (this.colorIndex + 1) % this.colors.length;
      return this.colors[this.colorIndex];
    }
  }

 
}
