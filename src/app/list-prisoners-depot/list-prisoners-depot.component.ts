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
import { PrisonerDepotLettreComponent } from "../prisoner-depot-lettre/prisoner-depot-lettre.component";
import { PrisonLocal } from "../model/prisonLocal.model";

@Component({
  selector: "app-list-prisoners-depot",
  templateUrl: "./list-prisoners-depot.component.html",
  styleUrls: ["./list-prisoners-depot.component.scss"],
})
export class ListPrisonersDepotComponent implements OnInit {
  displayedColumns: string[] = [
    "idPrisoner",
    "numDetention",
    "fullName",
    "nationalite",

    "codeResidance",
    "eventDate",
    "situation",
    "actionsSMS",
    "actionsLettre",
  ];
  dataSource = new MatTableDataSource<PrisonerVisitor>([]);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  prisoners: PrisonerVisitor[];
  verifiedList: PrisonerVisitor[] = [];
  filteredPrisoners: PrisonerVisitor[] = [];

  title = "إعلام الذوي بوضعية السجين";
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
  prefixSituation;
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
      switch (this.type) {
        case "nouveauEntree":
          this.title = "الإعلام بالإيداع";
          this.typeLettre = "E";
          break;
        case "mutationEntree":
          this.title = "الإعلام بنقلة";
          this.typeLettre = "M";
          break;
        case "liberationSortie":
          this.title = "الإعلام بسراح  ";
          this.typeLettre = "L";
          break;
      }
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
    this.isLoading = true;
    console.log("formValue");
    console.log(formValue);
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
    }

    switch (this.type) {
      case "nouveauEntree":
        this.title = "  إعلام ذوي السجين بالإيداع الأولي";
        this.typeLettre = "E";
        this.prefixSituation = "دخول جدد";
        break;

      case "mutationEntree":
        this.title = "  إعلام ذوي السجين بالنقل (خروج)";
        this.typeLettre = "M";
        this.prefixSituation = "قدم من   ";
        break;

      case "mutationSortie":
        this.title = "إعلام ذوي السجين بالنقل (خروج)   ";
        this.prefixSituation = "   ذهب إلى    ";
        break;

      case "liberationSortie":
        this.title = "  إعلام ذوي السجين بالإفراج ";
        this.typeLettre = "L";
        this.prefixSituation = " ";
        break;
    }
    this.dataSource.data = [];
    console.log(this.title);
    this.isLoading = false;
    this.hasError = false;
    this.verifiedList = [];
    console.log("baeed el onDateFormSubmit ", this.verifiedList);
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value
      .trim()
      .toLowerCase();

    this.dataSource.filterPredicate = (
      data: PrisonerVisitor,
      filter: string
    ) => {
      const idPrisoner = data.idPrisoner;
      const fullName = `${data.firstName} ${data.fatherName} ${data.grandFatherName} ${data.lastName}`;
      const dayTime = `${data.day} على الساعة ${data.time}`;

      let visitors = "";
      if (data.visitorsDto) {
        visitors = data.visitorsDto
          .map(
            (visitor) =>
              `${visitor.firstName} ${visitor.fatherName} ${visitor.grandFatherName} ${visitor.lastName}`
          )
          .join(" ");
      }

      return (
        idPrisoner.includes(filter) ||
        fullName.includes(filter) ||
        dayTime.includes(filter) ||
        (visitors && visitors.includes(filter))
      );
    };

    this.dataSource.filter = filterValue;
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
  //   const dialogRef = this.dialog.open(PrisonerDepotComponent, {
  //     maxHeight: "calc(100vh - 40px)", // espace de 20px en haut et bas
  //     maxWidth: "calc(100vw - 40px)", // espace de 20px à gauche et droite
  //     scrollStrategy: this.overlay.scrollStrategies.block(), // Enable block scroll strategy
  //     data: { idPrisoner: prisonerVisitor.idPrisoner, type: this.type },
  //   });
  //   console.log("this.type", this.type);
  // }
  navigateToVisitorsAssign(prisonerVisitor: PrisonerVisitor) {
    if (prisonerVisitor.visitorsDto && prisonerVisitor.visitorsDto.length > 0) {
      alert("Déjà informé");
      return; // on arrête ici
    }

    const dialogRef = this.dialog.open(PrisonerDepotComponent, {
      maxHeight: "calc(100vh - 80px)",
      maxWidth: "calc(100vw - 80px)",
      scrollStrategy: this.overlay.scrollStrategies.block(),
      disableClose: true, // ⛔ Empêche la fermeture sans action
      data: {
        idPrisoner: prisonerVisitor.idPrisoner,
        type: this.type,
      },
    });

    // ✅ Ici tu gères le résultat du popup
    dialogRef.afterClosed().subscribe((result) => {
      if (result === "saved") {
        console.log("تم الحفظ"); // tu peux aussi rafraîchir une liste ici
      } else if (result === "cancelled") {
        console.log("تم الإلغاء");
      }
    });

    console.log("this.type", this.type);
  }

  navigateToVisitorsAssignLettre(prisonerVisitor: PrisonerVisitor) {
    if (prisonerVisitor.visitorsDto && prisonerVisitor.visitorsDto.length > 0) {
      alert("Déjà informé");
    }
    const dialogRef = this.dialog.open(PrisonerDepotLettreComponent, {
      maxHeight: "calc(100vh - 80px)", // espace de 20px en haut et bas
      maxWidth: "calc(100vw - 80px)", // espace de 20px à gauche et droite
      scrollStrategy: this.overlay.scrollStrategies.block(), // Enable block scroll strategy
      data: { idPrisoner: prisonerVisitor.idPrisoner, type: this.type },
    });
    console.log("this.type", this.type);
  }
}
