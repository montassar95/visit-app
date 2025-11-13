import { Component, OnInit, ViewChild } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { PrisonerVisitor } from "../model/prisoner-visitor.model";
import { Prison } from "../model/prison.model";
import { MatTableDataSource } from "@angular/material/table";
import { MatCheckboxChange, MatDialog, MatPaginator } from "@angular/material";
import { Overlay } from "@angular/cdk/overlay";
import { ListVerifiedComponent } from "../list-verified/list-verified.component";
import { PrisonerVisitorComponent } from "../prisoner-visitor/prisoner-visitor.component";
import { PrisonLocal } from "../model/prisonLocal.model";

@Component({
  selector: "app-list-prisoners",
  templateUrl: "./list-prisoners.component.html",
  styleUrls: ["./list-prisoners.component.scss"],
})
export class ListPrisonersComponent implements OnInit {
  displayedColumns: string[] = [
    "idPrisoner",
    "numDetention",
    "fullName",
  
    "codeResidance",
    "visitors",
    "dayTime",
  ];

   // "eventDate",
   
  dataSource = new MatTableDataSource<PrisonerVisitor>([]);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  prisoners: PrisonerVisitor[];
  verifiedList: PrisonerVisitor[] = [];
  filteredPrisoners: PrisonerVisitor[] = [];
  title = "إدارة مواعيد الزيارة للمساجين";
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
  }) {
    this.isLoading = true;
    console.log("formValue");
    console.log(formValue);
    this.prison = formValue.prison;
    this.dataSource.data = [];
    switch (this.type) {
      case 1:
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
      case 2:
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
      case 3:
        this.prisonerVisitorService.getWithoutVisit(formValue).subscribe(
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
      ///// case 4 is executed by onDateVisiteSubmit() Method because not the same output component
      case 5:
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
      width: "80%", // Adjust the width as needed,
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
    visitType: number;
  }) {
    console.log("hi");
    console.log(formValue);
    this.dataSource.data = [];
    this.type = formValue.visitType;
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
        this.title = "  برمجة أول زيارة للمساجين بدون زيارات         ";
        this.typeLettre = "O";
        break;
      case 4:
        this.title = "تحديث جدول مواعيد الزيارات         ";
        break;
      case 5:
        this.title = "الإعلام بسراح";
        this.typeLettre = "L";
        break;
    }
    this.isLoading = true;
    switch (formValue.visitType) {
      case 3:
        console.log("hi 3 sans visit");
        this.prisonerVisitorService.getWithoutVisit(formValue).subscribe(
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
      ///// case 4 is executed by onDateVisiteSubmit() Method because not the same output component
      case 4:
        console.log("hi 4 avec visit");
        this.prison = formValue.prison;
        this.day = formValue.day;
        this.time = formValue.time;

        // nouveaux champs
        this.nom = formValue.nom;
        this.prenom = formValue.prenom;
        this.nomPere = formValue.nomPere;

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
        break;
    }
  }

  navigateToVisitorsAssign(idPrisoner: string) {
    const dialogRef = this.dialog.open(PrisonerVisitorComponent, {
      maxHeight: "calc(100vh - 80px)", // espace de 20px en haut et bas
      maxWidth: "calc(100vw - 80px)", // espace de 20px à gauche et droite
      scrollStrategy: this.overlay.scrollStrategies.block(), // Enable block scroll strategy
      data: { idPrisoner: idPrisoner, type: this.type },
    });
    console.log("this.type", this.type);
  }
}
