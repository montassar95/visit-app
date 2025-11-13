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
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { PrisonerVisitorComponent } from "../prisoner-visitor/prisoner-visitor.component";
import { PrisonLocal } from "../model/prisonLocal.model";

@Component({
  selector: "app-list-confirmation",
  templateUrl: "./list-confirmation.component.html",
  styleUrls: ["./list-confirmation.component.scss"],
})
export class ListConfirmationComponent implements OnInit {
  displayedColumns: string[] = [
    "statutSMS",
    "idPrisoner",
    "fullName",
    "visitors",
    "dayTime",
  ];
  dataSource = new MatTableDataSource<PrisonerVisitor>([]);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  prisoners: PrisonerVisitor[];
  verifiedList: PrisonerVisitor[] = [];
  filteredPrisoners: PrisonerVisitor[] = [];
  title: string;
  type: number;
  listeType: string;
  prison: PrisonLocal;
  statutSMS: string;
  from: string;
  to: string;

  isLoading: boolean;
  hasError = false;

  isHovered: boolean = false;
  isChecked: boolean = false;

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
      console.log("ha", this.type);
      switch (this.type) {
        case 0:
          this.title = "المصادقة على الإرساليات";
          break;
        case 1:
          this.title = "متابعة وضعية الرسائل";
          break;
      }
      this.dataSource.data = [];
      console.log(this.title);
      this.isLoading = false;
      this.hasError = false;
      this.listeType = "";
    });
    this.dataSource.paginator = this.paginator;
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
      data: { verifiedList: this.verifiedList, typeLettre: this.listeType },
    });
    console.log("showPopup()", this.verifiedList);
  }

  generatePdf() {
    this.isLoading = true;
    this.prisonerVisitorService
      .findByStatusPdf(
        this.prison,
        this.listeType,
        this.statutSMS,
        this.from,
        this.to
      )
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

  onSubmitListType(formValue: {
    prison: PrisonLocal;
    listeType: string;
    statutSMS: string;
    from: string;
    to: string;
  }) {
    console.log(formValue);
    this.prison = formValue.prison;
    this.listeType = formValue.listeType;
    this.statutSMS = formValue.statutSMS;
    this.from = formValue.from;
    this.to = formValue.to;
    this.dataSource.data = [];
    this.isLoading = true;
    this.prisonerVisitorService.findByStatus(formValue).subscribe(
      (data) => {
        console.log(data);
        this.dataSource.data = data || [];
        this.isLoading = false;
        this.hasError = false;
        this.verifiedList = [];
        console.log("baeed el onSubmitListType ", this.verifiedList);
      },
      (error) => {
        this.isLoading = false;
        this.hasError = true;
        this.verifiedList = [];
      }
    );
  }

  navigateToVisitorsAssign(idPrisoner: string, type: number) {
    /*const url = `/visit-sms/#/visitors-assign/${idPrisoner}/${type}`;
    const newTab = window.open(url, '_blank');
    if (newTab) {
      newTab.focus(); // Focus the new tab/window
    }*/

    const dialogRef = this.dialog.open(PrisonerVisitorComponent, {
      //width: "50%", // Adjust the width as needed,
      maxHeight: "100vh",
      scrollStrategy: this.overlay.scrollStrategies.block(), // Enable block scroll strategy
      data: { idPrisoner: idPrisoner, type: type },
    });
    console.log("this.type", this.type);
  }
}
