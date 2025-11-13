import { Overlay } from "@angular/cdk/overlay";
import { Component, OnInit, ViewChild } from "@angular/core";
import {
  MatTableDataSource,
  MatPaginator,
  MatDialog,
  MatCheckboxChange,
} from "@angular/material";
import { Router, ActivatedRoute } from "@angular/router";
import { ListVerifiedComponent } from "../list-verified/list-verified.component";
import { Prison } from "../model/prison.model";
import { PrisonerVisitor } from "../model/prisoner-visitor.model";
import { PrisonerVisitorComponent } from "../prisoner-visitor/prisoner-visitor.component";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { PrisonerDepotComponent } from "../prisoner-depot/prisoner-depot.component";
import { PrisonerManagementRoomComponent } from "../prisoner-management-room/prisoner-management-room.component";
import Swal from "sweetalert2";
import { PrisonLocal } from "../model/prisonLocal.model";

@Component({
  selector: "app-list-prisoners-management-room",
  templateUrl: "./list-prisoners-management-room.component.html",
  styleUrls: ["./list-prisoners-management-room.component.scss"],
})
export class ListPrisonersManagementRoomComponent implements OnInit {
  displayedColumns: string[] = [
    "idPrisoner",
    "numDetention",
    "fullName",
    "nationalite",

    "codeResidance",
    // "eventDate",
    "situation",
    "lieuAffectationComplet",
    // "assignRoom",
  ];
  dataSource = new MatTableDataSource<PrisonerVisitor>([]);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  prisoners: PrisonerVisitor[];
  verifiedList: PrisonerVisitor[] = [];
  filteredPrisoners: PrisonerVisitor[] = [];
  title: string = "   توزيع المساجين على الغرف     ";
  titleLetters: string[] = [];

  type: string;
  prison: PrisonLocal;
  typeLettre: string;

  day: string;
  time: string;

  isLoading: boolean;
  hasError = false;

  isHovered: boolean = false;
  isChecked: boolean = false;
  nom: string;
  prenom: string;
  nomPere: string;
  prefixSituation: string;

  lastSearchParams: {
    prison: PrisonLocal;
    from: string;
    to: string;
    nom?: string;
    prenom?: string;
    nomPere?: string;
    mouvementType?: string;
  } | null = null;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private prisonerVisitorService: PrisonerVisitorService,
    private dialog: MatDialog,
    private overlay: Overlay
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((params) => {
      this.type = params["type"];
      // switch (this.type) {
      //   case "nouveau":
      //     this.title = "الإعلام بالإيداع";
      //     this.typeLettre = "E";
      //     break;
      //   case "mutation":
      //     this.title = "الإعلام بنقلة";
      //     this.typeLettre = "M";
      //     break;
      // }
      this.dataSource.data = [];
      console.log(this.title);
      this.isLoading = false;
      this.hasError = false;
    });
    this.dataSource.paginator = this.paginator;
  }

  onDateIntervalFormSubmit(formValue: {
    prison: PrisonLocal;
    from: string;
    to: string;
    nom?: string;
    prenom?: string;
    nomPere?: string;
    mouvementType?: string;
  }) {
    this.lastSearchParams = { ...formValue };
    this.refresh();
  }

  refresh() {
    const formValue = this.lastSearchParams;
    this.isLoading = true;
    console.log("formValue");
    console.log(formValue);
    this.prison = formValue.prison;
    this.type = formValue.mouvementType;
    this.prison = formValue.prison;
    this.dataSource.data = [];
    switch (this.type) {
      case "nouveauEntree":
        this.prisonerVisitorService.getEntering(formValue).subscribe(
          (data) => {
            console.log(data);
            this.dataSource.data = data || [];
            this.isLoading = false;
            this.hasError = false;
          },
          (error) => {
            this.isLoading = false;
            this.hasError = true;
          }
        );
        break;
      case "mutationEntree":
        this.prisonerVisitorService.getMutating(formValue).subscribe(
          (data) => {
            console.log(data);
            this.dataSource.data = data || [];
            this.isLoading = false;
            this.hasError = false;
          },
          (error) => {
            this.isLoading = false;
            this.hasError = true;
          }
        );
        break;
      case "mutationSortie":
        this.prisonerVisitorService.getMutatingSortant(formValue).subscribe(
          (data) => {
            console.log(data);
            this.dataSource.data = data || [];
            this.isLoading = false;
            this.hasError = false;
          },
          (error) => {
            this.isLoading = false;
            this.hasError = true;
          }
        );
        break;
      case "liberationSortie":
        this.prisonerVisitorService.getLeaving(formValue).subscribe(
          (data) => {
            console.log(data);
            this.dataSource.data = data || [];
            this.isLoading = false;
            this.hasError = false;
          },
          (error) => {
            this.isLoading = false;
            this.hasError = true;
          }
        );
        break;
      case "residant":
        this.prisonerVisitorService.getResidant(formValue).subscribe(
          (data) => {
            console.log(data);
            this.dataSource.data = data || [];
            this.isLoading = false;
            this.hasError = false;
          },
          (error) => {
            this.isLoading = false;
            this.hasError = true;
          }
        );
        break;
    }

    switch (this.type) {
      case "nouveauEntree":
        this.title = "  توزيع المساجين الدخلون   جدد  على الغرف";
        this.typeLettre = "E";
        this.prefixSituation = "دخول جدد";
        break;

      case "mutationEntree":
        this.title = "  توزيع المساجين القادمين عبر نقل من سجون أخرى على الغرف";
        this.typeLettre = "M";
        this.prefixSituation = "قدم من   ";
        break;

      case "mutationSortie":
        this.title = "  إخلاء  غرف المساجين المنقولين إلى سجون أخرى";
        this.prefixSituation = "   ذهب إلى    ";
        break;

      case "liberationSortie":
        this.title = "  إخلاء  غرف المساجين المفرج عنهم  ";
        this.typeLettre = "L";
        this.prefixSituation = " ";
        break;

      case "residant":
        this.title = "المساجين المقيمون حالياً في الغرف     ";
        this.typeLettre = "O";
        this.prefixSituation = null;
        break;
    }
    this.verifiedList = [];
    console.log("baeed el onDateFormSubmit ", this.verifiedList);
  }

  filterComplexe: string = "";
  filterPavillon: string = "";
  filterChambre: string = "";
  searchText: string = "";
  filteredCount: number = 0;

  // Fonction de normalisation arabe
  normalizeArabic(text: string | undefined | null): string {
    if (!text) return "";
    return (
      text
        .trim()
        .toLowerCase()
        // Normaliser les alifs
        .replace(/[أإآا]/g, "ا")
        // Normaliser les yaa
        .replace(/[ىي]/g, "ي")
        // Normaliser taa marbuta et t
        .replace(/[ةت]/g, "ت")
        // Normaliser heh arabe et variantes
        .replace(/[هﻩـ]/g, "ه")
        // Supprimer espaces multiples
        .replace(/\s+/g, " ")
    );
  }

  applyFilters(): void {
    const textFilter = this.normalizeArabic(this.searchText);
    const complexFilter = this.normalizeArabic(this.filterComplexe);
    const pavillonFilter = this.normalizeArabic(this.filterPavillon);
    const chambreFilter = this.normalizeArabic(this.filterChambre);

    this.dataSource.filterPredicate = (
      data: PrisonerVisitor,
      filter: string
    ) => {
      const fullName = [
        data.firstName,
        data.fatherName,
        data.grandFatherName,
        data.lastName,
      ]
        .map((f) => this.normalizeArabic(f))
        .join(" ");

      const idPrisoner = this.normalizeArabic(data.idPrisoner);
      const codeResidance = this.normalizeArabic(data.codeResidance);
      const complexeNom = this.normalizeArabic(data.complexeNom);
      const pavillonNom = this.normalizeArabic(data.pavillonNom);
      const chambreNom = this.normalizeArabic(data.chambreNom);

      // Multi-mots pour recherche texte
      const textWords = textFilter.split(/\s+/).filter((w) => w.length > 0);
      const matchesText = textWords.every((word) =>
        [fullName, idPrisoner, codeResidance].join(" ").includes(word)
      );

      const matchesComplexe =
        !complexFilter || complexeNom.includes(complexFilter);
      const matchesPavillon =
        !pavillonFilter || pavillonNom.includes(pavillonFilter);
      const matchesChambre =
        !chambreFilter || chambreNom.includes(chambreFilter);

      return (
        matchesText && matchesComplexe && matchesPavillon && matchesChambre
      );
    };

    this.dataSource.filter = Math.random().toString();
    this.filteredCount = this.dataSource.filteredData.length;
  }

  onDateVisiteSubmit(formValue: {
    prison: PrisonLocal;
    day: string;
    time: string;
    nom: string;
    prenom: string;
    nomPere: string;
    idPrisoner: string;
    numeroEcrou: string;
  }) {
    console.log("chombre");
    console.log(formValue);

    this.prison = formValue.prison;
    this.day = formValue.day;
    this.time = formValue.time;

    // nouveaux champs
    this.nom = formValue.nom;
    this.prenom = formValue.prenom;
    this.nomPere = formValue.nomPere;

    this.dataSource.data = [];
    this.isLoading = true;

    this.prisonerVisitorService.getVisite(formValue).subscribe(
      (data) => {
        console.log(data);
        this.dataSource.data = data || [];
        this.isLoading = false;
        this.hasError = false;
        this.verifiedList = [];
        console.log("baeed el onDateVisiteSubmit ", this.verifiedList);
      },
      (error) => {
        this.isLoading = false;
        this.hasError = true;
        this.verifiedList = [];
      }
    );
  }

  // navigateToVisitorsAssign(prisonerVisitor: PrisonerVisitor) {
  //   if (prisonerVisitor.visitorsDto && prisonerVisitor.visitorsDto.length > 0) {
  //     alert("Déjà informé");
  //   }
  //   const dialogRef = this.dialog.open(PrisonerManagementRoomComponent, {
  //     maxHeight: "calc(100vh - 40px)", // espace de 20px en haut et bas
  //     maxWidth: "calc(100vw - 40px)", // espace de 20px à gauche et droite
  //     scrollStrategy: this.overlay.scrollStrategies.block(), // Enable block scroll strategy
  //     data: { idPrisoner: prisonerVisitor.idPrisoner, type: this.type },
  //   });
  //   console.log("this.type", this.type);
  // }

  navigateToVisitorsAssign(prisonerVisitor: PrisonerVisitor) {
    // Nom complet du prisonnier
    const fullName = `${prisonerVisitor.firstName} ${prisonerVisitor.fatherName} ${prisonerVisitor.grandFatherName} ${prisonerVisitor.lastName}`;

    // Si libéré
    if (prisonerVisitor.statutFermer === "L") {
      const dateOnly = prisonerVisitor.dateLiberation.split(" ")[0] || "";
      Swal.fire({
        title: `السجين ${fullName} في حالة سراح`,
        html: `التاريخ: <b>${dateOnly}</b><br>السبب: <b>${prisonerVisitor.motifLiberation}</b>`,
        icon: "warning",
        confirmButtonText: "حسناً",
        confirmButtonColor: "#d33",
      });
      return;
    }

    // Si mutation (F)
    if (prisonerVisitor.statutFermer === "F") {
      Swal.fire({
        title: `السجين ${fullName}`,
        html: `إقامته الحالية مغلقة بسبب نقله إلى سجن آخر.<br><br>لا يمكن القيام بأي عملية عليه في هذا السجن.`,
        icon: "info",
        confirmButtonText: "حسناً",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    // Déjà notifié
    if (prisonerVisitor.visitorsDto && prisonerVisitor.visitorsDto.length > 0) {
      Swal.fire({
        title: "معلومة",
        text: "تم إعلامه مسبقاً",
        icon: "info",
        confirmButtonText: "حسناً",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    // Sinon ouvrir le dialogue
    // Ouvrir le dialogue
    const dialogRef = this.dialog.open(PrisonerManagementRoomComponent, {
      maxHeight: "calc(100vh - 80px)", // espace de 20px en haut et bas
      maxWidth: "calc(100vw - 80px)", // espace de 20px à gauche et droite
      scrollStrategy: this.overlay.scrollStrategies.block(),
      data: { idPrisoner: prisonerVisitor.idPrisoner, type: this.type },
    });

    // 🔄 Rafraîchir la liste après fermeture du dialogue
    dialogRef.afterClosed().subscribe((result) => {
      console.log("refresh");
      if (!result || result.action !== "refresh") {
        return; // rien à faire
      }

      // Sinon, rafraîchir la ligne
      const index = this.dataSource.data.findIndex(
        (d) => d.idPrisoner === prisonerVisitor.idPrisoner
      );
      if (index !== -1) {
        this.prisonerVisitorService
          .getAssignmentByPrisonerAndDate(
            prisonerVisitor.idPrisoner,
            this.lastSearchParams.from
          )
          .subscribe((dataBackEnd) => {
            if (dataBackEnd) {
              this.dataSource.data[index].chambreNom = dataBackEnd.chambreName;
              this.dataSource.data[index].pavillonNom =
                dataBackEnd.pavillonName;
              this.dataSource.data[index].complexeNom =
                dataBackEnd.complexeName;
              this.dataSource.data[index].centreNom = dataBackEnd.centreName;
              this.dataSource.data[index].prisonNom = dataBackEnd.prisonName;
              this.dataSource.data[index].endDate = dataBackEnd.endDate;
            } else {
              this.dataSource.data[index].chambreNom = null;
              this.dataSource.data[index].pavillonNom = null;
              this.dataSource.data[index].complexeNom = null;
              this.dataSource.data[index].centreNom = null;
              this.dataSource.data[index].prisonNom = null;
              this.dataSource.data[index].endDate = null;
            }

            // Mise à jour de la datasource
            this.dataSource.data = [...this.dataSource.data];

            // Highlight (toujours)
            this.dataSource.data[index].highlight = true;
            setTimeout(
              () => (this.dataSource.data[index].highlight = false),
              60000
            );
          });
      }
    });
  }

  // Dans ton composant .ts
}
