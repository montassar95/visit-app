import { Overlay } from "@angular/cdk/overlay";
import { Component, Inject, OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { MatDialog, MAT_DIALOG_DATA } from "@angular/material";
import { ActivatedRoute } from "@angular/router";
import { Visitor } from "typescript";
import { Prison } from "../model/prison.model";
import { SecurityCenter } from "../model/securityCenter.model";
import { SecurityZone } from "../model/securityZone.model";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";

@Component({
  selector: "app-prisoner-depot-lettre",
  templateUrl: "./prisoner-depot-lettre.component.html",
  styleUrls: ["./prisoner-depot-lettre.component.scss"],
})
export class PrisonerDepotLettreComponent implements OnInit {
  idPrisoner: string;
 
  prisonerForm: FormGroup;
  securityZoneForm: FormGroup;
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

  zones: SecurityZone[] = [];
  centers: SecurityCenter[] = [];

  filteredCenters: string[] = [];

  editingIndex: number = null;
  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService,
    private activatedRoute: ActivatedRoute,
    private dialog: MatDialog,
    private overlay: Overlay,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.prisonerForm = this.prisonerVisitorService.createPrisonerForm();
    
    this.prisonerForm = this.prisonerVisitorService.createPrisonerForm();
    this.securityZoneForm = this.fb.group({
      securityZone: [null, Validators.required],
      securityCenter: [null, Validators.required],

      // ➕ Nouveau champ pour Oui/Non notification
      wantsNotification: [null, Validators.required],
    });
    // Charger toutes les zones depuis la base
    this.loadZones();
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

  loadZones() {
    this.prisonerVisitorService.getAllZones().subscribe({
      next: (data) => {
        this.zones = data;
      },
      error: (err) => console.error("Erreur lors du chargement des zones", err),
    });
  }

  onZoneChange(event: Event) {
    const selectedZoneId = +(event.target as HTMLSelectElement).value;
    if (!selectedZoneId) return;

    this.prisonerVisitorService.getCentersByZone(selectedZoneId).subscribe({
      next: (data) => {
        this.centers = data;
        this.prisonerForm.patchValue({ securityCenter: null });
      },
      error: (err) => console.error("Erreur chargement centres", err),
    });
  }

   
}
