import { Component, OnInit } from '@angular/core';
import { Centre } from '../model/centre.model';
import { Chambre } from '../model/chambre.model';
import { Complexe } from '../model/complexe.model';
import { Pavillon } from '../model/pavillon.model';
import { PrisonLocal } from '../model/prisonLocal.model';
import { PrisonerVisitorService } from '../service/prisoner-visitor.service';

@Component({
  selector: "app-prisoner-chambre",
  templateUrl: "./prisoner-chambre.component.html",
  styleUrls: ["./prisoner-chambre.component.scss"],
})
export class PrisonerChambreComponent implements OnInit {
  prisons: PrisonLocal[] = [];
  centres: Centre[] = [];
  complexes: Complexe[] = [];
  pavillons: Pavillon[] = [];
  chambres: Chambre[] = [];

  selectedPrison?: PrisonLocal;
  selectedCentre?: Centre;
  selectedComplexe?: Complexe;
  selectedPavillon?: Pavillon;

  newPrison: PrisonLocal = new PrisonLocal();
  newCentre: Centre = new Centre();
  newComplexe: Complexe = new Complexe();
  newPavillon: Pavillon = new Pavillon();
  newChambre: Chambre = new Chambre();

  message = "";
  // ✅ liste des types de chambres
  typesChambre: string[] = [
    "عادية",
    "صغار",
    "تشغيل",
    "عزلة صحية",
    "عزلة أمنية",
    "إنفرادي",
    "عادي",
    "إيداعات هامة  ",
  ];
  constructor(private gestionService: PrisonerVisitorService) {}

  ngOnInit(): void {
    this.loadPrisons();
  }

  // ----------- PRISON -----------
  loadPrisons() {
    this.gestionService
      .getAllPrisonsLocal()
      .subscribe((data) => (this.prisons = data));
  }

  addPrison() {
    if (!this.newPrison.name) return;
    console.log(this.newPrison);
    this.gestionService.addPrison(this.newPrison).subscribe(() => {
      this.message = "✅ Prison ajoutée avec succès";
      this.newPrison = new PrisonLocal();
      this.loadPrisons();
    });
  }

  selectPrison(p: PrisonLocal) {
    this.selectedPrison = p;
    this.gestionService
      .getCentresByPrison(p.id)
      .subscribe((data) => (this.centres = data));
    this.complexes = [];
    this.pavillons = [];
    this.chambres = [];
  }

  deletePrison(id: number) {
    this.gestionService.deletePrison(id).subscribe(() => {
      this.message = "🗑️ Prison supprimée";
      this.loadPrisons();
    });
  }

  // ----------- CENTRE -----------
  addCentre() {
    if (!this.selectedPrison || !this.newCentre.name) return;
    this.newCentre.prison = this.selectedPrison;
    this.gestionService.addCentre(this.newCentre).subscribe(() => {
      this.message = "✅ Centre ajouté";
      this.newCentre = new Centre();
      this.selectPrison(this.selectedPrison!);
    });
  }

  selectCentre(c: Centre) {
    this.selectedCentre = c;
    this.gestionService
      .getComplexesByCentre(c.id)
      .subscribe((data) => (this.complexes = data));
    this.pavillons = [];
    this.chambres = [];
  }

  deleteCentre(id: number) {
    this.gestionService.deleteCentre(id).subscribe(() => {
      this.message = "🗑️ Centre supprimé";
      if (this.selectedPrison) this.selectPrison(this.selectedPrison);
    });
  }

  // ----------- COMPLEXE -----------
  addComplexe() {
    if (!this.selectedCentre || !this.newComplexe.name) return;
    this.newComplexe.centre = this.selectedCentre;
    this.gestionService.addComplexe(this.newComplexe).subscribe(() => {
      this.message = "✅ Complexe ajouté";
      this.newComplexe = new Complexe();
      this.selectCentre(this.selectedCentre!);
    });
  }

  selectComplexe(c: Complexe) {
    this.selectedComplexe = c;
    this.gestionService
      .getPavillonsByComplexe(c.id)
      .subscribe((data) => (this.pavillons = data));
    this.chambres = [];
  }

  deleteComplexe(id: number) {
    this.gestionService.deleteComplexe(id).subscribe(() => {
      this.message = "🗑️ Complexe supprimé";
      if (this.selectedCentre) this.selectCentre(this.selectedCentre);
    });
  }

  // ----------- PAVILLON -----------
  addPavillon() {
    if (!this.selectedComplexe || !this.newPavillon.name) return;
    this.newPavillon.complexe = this.selectedComplexe;
    this.gestionService.addPavillon(this.newPavillon).subscribe(() => {
      this.message = "✅ Pavillon ajouté";
      this.newPavillon = new Pavillon();
      this.selectComplexe(this.selectedComplexe!);
    });
  }

  selectPavillon(p: Pavillon) {
    this.selectedPavillon = p;
    this.gestionService
      .getChambresByPavillon(p.id)
      .subscribe((data) => (this.chambres = data));
  }

  deletePavillon(id: number) {
    this.gestionService.deletePavillon(id).subscribe(() => {
      this.message = "🗑️ Pavillon supprimé";
      if (this.selectedComplexe) this.selectComplexe(this.selectedComplexe);
    });
  }

  // ----------- CHAMBRE -----------
  addChambre() {
    if (!this.selectedPavillon || !this.newChambre.name) return;
    this.newChambre.pavillon = this.selectedPavillon;
    this.gestionService.addChambre(this.newChambre).subscribe(() => {
      this.message = "✅ Chambre ajoutée";
      this.newChambre = new Chambre();
      this.selectPavillon(this.selectedPavillon!);
    });
  }

  deleteChambre(id: number) {
    this.gestionService.deleteChambre(id).subscribe(() => {
      this.message = "🗑️ Chambre supprimée";
      if (this.selectedPavillon) this.selectPavillon(this.selectedPavillon);
    });
  }
}