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
import { PrisonerAudienceComponent } from "../prisoner-audience/prisoner-audience.component";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { PrisonerReceptionComponent } from "../prisoner-reception/prisoner-reception.component";
import { PrisonLocal } from "../model/prisonLocal.model";

@Component({
  selector: "app-list-prisoners-reception",
  templateUrl: "./list-prisoners-reception.component.html",
  styleUrls: ["./list-prisoners-reception.component.scss"],
})
export class ListPrisonersReceptionComponent implements OnInit {
  displayedColumns: string[] = [
    "idPrisoner",
    "numDetention",
    "fullName",
    "eventDate",
    "codeResidance",
  ];
  dataSource = new MatTableDataSource<PrisonerVisitor>([]);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  prisoners: PrisonerVisitor[];
  verifiedList: PrisonerVisitor[] = [];
  filteredPrisoners: PrisonerVisitor[] = [];
  title: string;
  type: number;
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

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private prisonerVisitorService: PrisonerVisitorService,
    private dialog: MatDialog,
    private overlay: Overlay
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((params) => {
      this.type = +params["type"];
      switch (this.type) {
        case 1:
          this.title = "الإعلام بالإيداع";
          this.typeLettre = "E";
          break;
        case 2:
          this.title = "الإعلام بنقلة";
          this.typeLettre = "M";
          break;
        case 3:
          //
          this.title = "تحديد موعد الزيارة (مساجين بدون زيارات)";
          this.typeLettre = "O";
          break;
        case 4:
          this.title = "الإطلاع على زيارات المساجين    ";
          break;
        case 5:
          this.title = "الإعلام بسراح";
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

  // onDateIntervalFormSubmit(formValue: {
  //   prison: Prison;
  //   from: string;
  //   to: string;
  //   nom?: string;
  //   prenom?: string;
  //   nomPere?: string;
  // }) {
  //   this.isLoading = true;
  //   console.log("formValue");
  //   console.log(formValue);
  //   this.prison = formValue.prison;
  //   this.dataSource.data = [];
  //   this.prisonerVisitorService.getAllPrisonersExisting(formValue).subscribe(
  //     (data) => {
  //       console.log(data);
  //       this.dataSource.data = data || [];
  //       this.isLoading = false;
  //       this.hasError = false;
  //     },
  //     (error) => {
  //       this.isLoading = false;
  //       this.hasError = true;
  //     }
  //   );

  //   this.verifiedList = [];
  //   console.log("baeed el onDateFormSubmit ", this.verifiedList);
  // }
  onDateIntervalFormSubmit(formValue: {
    prison: PrisonLocal;
    from: string;
    to: string;
    nom?: string;
    prenom?: string;
    nomPere?: string;
    idPrisoner?: string;
    numeroEcrou?: string;
  }) {
    this.isLoading = true;
    console.log("formValue");
    console.log(formValue);
    this.prison = formValue.prison;
    this.dataSource.data = [];
    this.prisonerVisitorService
      .getAllPrisonersExistingFromPenal(formValue)
      .subscribe(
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

    this.verifiedList = [];
    console.log("baeed el onDateFormSubmit ", this.verifiedList);
  }

  onCheckboxChange(event: MatCheckboxChange, row: PrisonerVisitor): void {
    if (event.checked) {
      this.isChecked = event.checked;
      // If checkbox is checked, add the row to verifiedList
      this.verifiedList.push(row);
    } else {
      // If checkbox is unchecked, remove the row from verifiedList
      const index = this.verifiedList.findIndex(
        (item) => item.idPrisoner === row.idPrisoner
      );
      if (index !== -1) {
        this.verifiedList.splice(index, 1);
      }
    }

    if (event.checked && row.statutSMS === "FAILED") {
      this.isHovered = false;
    }
  }

  showPopup() {
    const dialogRef = this.dialog.open(ListVerifiedComponent, {
      //  width: "80%", // Adjust the width as needed,
      maxHeight: "100vh",
      scrollStrategy: this.overlay.scrollStrategies.block(), // Enable block scroll strategy
      data: { verifiedList: this.verifiedList, type: this.type },
    });
    console.log("showPopup()", this.verifiedList);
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

  generatePdf() {
    this.isLoading = true;

    if (this.type == 3) {
      this.prisonerVisitorService
        .findByStatusPdf(this.prison, "withOutVisit", "any", "any", "any")
        .subscribe(
          (pdf) => {
            const blob = new Blob([pdf], { type: "application/pdf" });
            const url = URL.createObjectURL(blob);
            window.open(url, "_blank");
            this.isLoading = false;
          },
          (err) => {
            this.isLoading = false;
            this.hasError = true;
          }
        );
    } else if (this.type == 4) {
      this.prisonerVisitorService
        .getVisitePdf(this.prison, this.day, this.time)
        .subscribe(
          (pdf) => {
            const blob = new Blob([pdf], { type: "application/pdf" });
            const url = URL.createObjectURL(blob);
            window.open(url, "_blank");
            this.isLoading = false;
          },
          (err) => {
            this.isLoading = false;
            this.hasError = true;
          }
        );
    }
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

  navigateToVisitorsAssign(idPrisoner: string) {
    /* const url = `/visit-sms/#/visitors-assign/${idPrisoner}/${type}`;
     const newTab = window.open(url, '_blank');
     if (newTab) {
       newTab.focus(); // Focus the new tab/window
     }*/

    const dialogRef = this.dialog.open(PrisonerReceptionComponent, {
      maxHeight: "calc(100vh - 40px)", // espace de 20px en haut et bas
      maxWidth: "calc(100vw - 40px)", // espace de 20px à gauche et droite
      scrollStrategy: this.overlay.scrollStrategies.block(), // Enable block scroll strategy
      data: { idPrisoner: idPrisoner, type: this.type },
    });

    console.log("this.type", this.type);
  }
}
