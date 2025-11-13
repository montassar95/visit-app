import { DatePipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ValidatorFn } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Prison } from '../model/prison.model';
import { PrisonerVisitorService } from '../service/prisoner-visitor.service';
import { PrisonLocal } from '../model/prisonLocal.model';
import { Centre } from '../model/centre.model';
import { Complexe } from '../model/complexe.model';
import { Pavillon } from '../model/pavillon.model';
import { Chambre } from '../model/chambre.model';

@Component({
  selector: "app-prisoner-management-room-select",
  templateUrl: "./prisoner-management-room-select.component.html",
  styleUrls: ["./prisoner-management-room-select.component.scss"],
})
export class PrisonerManagementRoomSelectComponent implements OnInit {
  dateForm!: FormGroup;
  @Output() formSubmitted = new EventEmitter<any>();
  type: number;
  prisons: PrisonLocal[];
  showDate = true;
  centres: Centre[] = [];
  complexes: Complexe[] = [];
  pavilions: Pavillon[] = [];
  rooms: Chambre[] = [];
  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService,
    private activatedRoute: ActivatedRoute,
    private datePipe: DatePipe
  ) {}

  ngOnInit() {
    this.dateForm = this.fb.group({
      prison: [null, Validators.required],
      center: [null],
      complexe: [null],
      pavilion: [null],
      room: [null],
      uniqueDate: [null], // remplace from/to
      nom: [""],
      prenom: [""],
      nomPere: [""],
      mouvementType: ["nouveauEntree", Validators.required],
    });
    this.loadPrisons();
    // Hiérarchie dynamique
    this.dateForm.get("prison").valueChanges.subscribe((prison: any) => {
      console.log(prison);
      const prisonId = Number(prison.id);
      this.centres = [];

      this.dateForm.patchValue({
        center: null,
        complexe: null,
        pavilion: null,
        room: null,
      });
      if (prisonId) this.loadCentres(prisonId);
    });

    this.dateForm.get("center").valueChanges.subscribe((id: any) => {
      const centreId = Number(id);
      this.complexes = [];

      this.dateForm.patchValue({ complexe: null, pavilion: null, room: null });
      if (centreId) this.loadComplexes(centreId);
    });

    this.dateForm.get("complexe").valueChanges.subscribe((id: any) => {
      const complexeId = Number(id);
      this.pavilions = [];
      this.rooms = [];
      this.dateForm.patchValue({ pavilion: null, room: null });
      if (complexeId) this.loadPavillons(complexeId);
    });

    this.dateForm.get("pavilion").valueChanges.subscribe((id: any) => {
      const pavillonId = Number(id);
      this.rooms = [];
      this.dateForm.patchValue({ room: null });
      if (pavillonId) this.loadChambres(pavillonId);
    });

    // Charger prisons
    // this.prisonerVisitorService
    //   .getAllPrisons()
    //   .subscribe((prisons) => (this.prisons = prisons));

    // Sur changement du mouvementType
    this.dateForm.get("mouvementType").valueChanges.subscribe((value) => {
      if (value === "residant") {
        this.showDate = false;
        const today = this.datePipe.transform(new Date(), "yyyy-MM-dd");
        this.dateForm.patchValue({ uniqueDate: today });
      } else {
        this.showDate = true;
      }
    });

    // type == 3 => mettre date aujourd'hui par défaut
    this.activatedRoute.params.subscribe((params) => {
      this.type = +params["type"];
      if (this.type == 3) {
        const today = this.datePipe.transform(new Date(), "yyyy-MM-dd");
        this.dateForm.patchValue({ uniqueDate: today });
      }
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
            this.dateForm.patchValue({ prison: defaultPrison.id });

            // Charger directement le centre associé
            this.loadCentres(defaultPrison.id);
          } else {
            // Sinon activer le select
            this.dateForm.get("prison").enable();
          }
        },
        error: (err) => console.error("Erreur chargement prisons", err),
      });
  }
  loadCentres(prisonId: number) {
    this.prisonerVisitorService.getCentresByPrison(prisonId).subscribe({
      next: (data) => {
        this.centres = data;

        // Vérifier si la liste ne contient qu'un seul centre "الافتراضي"
        if (this.centres.length === 1) {
          const defaultCentre = this.centres[0];

          this.dateForm.patchValue({ center: defaultCentre.id });
          // Désactiver le select
          this.dateForm.get("center").disable();
          // Charger directement les complexes
          this.loadComplexes(defaultCentre.id);
        } else {
          // Sinon activer le select
          this.dateForm.get("center").enable();
        }
      },
      error: (err) => console.error(err),
    });
  }

  loadComplexes(centreId: number) {
    this.prisonerVisitorService.getComplexesByCentre(centreId).subscribe({
      next: (data) => {
        this.complexes = data;

        // Vérifier si la liste ne contient qu'un seul complexe "الافتراضي"
        if (this.complexes.length === 1) {
          const defaultComplex = this.complexes[0];
          // Sélection automatique
          this.dateForm.patchValue({ complex: defaultComplex.id });

          // Charger directement les pavillons
          // this.loadPavillons(defaultComplex.id);
            this.dateForm.get("complexe").disable();
           this.loadPavillons(defaultComplex.id);
        } else {
          // Sinon activer le select
          this.dateForm.get("complexe").enable();
        }
      },
      error: (err) => console.error(err),
    });
  }
  loadPavillons(complexeId: number) {
    this.prisonerVisitorService.getPavillonsByComplexe(complexeId).subscribe({
      next: (data) => {
        this.pavilions = data;

        // Vérifier si la liste ne contient qu'un seul pavillon "الافتراضي"
        if (this.pavilions.length === 1) {
          const defaultPavilion = this.pavilions[0];
          // Sélection automatique
          this.dateForm.patchValue({ pavilion: defaultPavilion.id });
          // Désactiver le select
          this.dateForm.get("pavilion").disable();
          // Charger directement les chambres
          this.loadChambres(defaultPavilion.id);
        } else {
          // Sinon activer le select
          this.dateForm.get("pavilion").enable();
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
  onSubmit() {

    let formValue = { ...this.dateForm.value };
console.log(formValue);
    // Copier uniqueDate → from / to avant envoi au parent
    formValue.from = formValue.uniqueDate;
    formValue.to = formValue.uniqueDate;

    this.formSubmitted.emit(formValue);
  }

  get fromControl() {
    return this.dateForm.get("from");
  }

  get toControl() {
    return this.dateForm.get("to");
  }

  // Your dateRangeValidator function remains the same
  private dateRangeValidator: ValidatorFn = (): {
    [key: string]: any;
  } | null => {
    let invalid = false;
    const from = this.dateForm && this.dateForm.get("from").value;
    const to = this.dateForm && this.dateForm.get("to").value;
    if (from && to) {
      invalid = new Date(from).valueOf() > new Date(to).valueOf();
    }
    return invalid ? { invalidRange: { from, to } } : null;
  };
  getRadioStyle(type: string, color: string) {
    const selected = this.dateForm.get("mouvementType").value === type;
    return {
      "background-color": selected ? color : "#f9fbfe",
      color: selected ? "#fff" : "#000",
      transition: "0.3s ease",
    };
  }
}
