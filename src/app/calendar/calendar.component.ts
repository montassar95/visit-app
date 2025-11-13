import { Component, EventEmitter, Inject, Input, Output } from "@angular/core";
import { Prison } from "../model/prison.model";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { MAT_DIALOG_DATA } from "@angular/material/dialog";

@Component({
  selector: "app-calendar",
  templateUrl: "./calendar.component.html",
  styleUrls: ["./calendar.component.scss"],
})
export class CalendarComponent {
  // Define an Output EventEmitter
  @Output() cellClick = new EventEmitter<{
    day: string;
    time: string;
    centre: string;
    salle: string;
  }>();

  @Input() prison: Prison;

  // Function to handle cell click
  onCellClick(day: string, time: string) {
    console.log({
      day,
      time,
      centre: this.selectedCentre,
      salle: this.selectedSalle,
    });

    this.cellClick.emit({
      day,
      time,
      centre: String(this.selectedCentre),
      salle: String(this.selectedSalle),
    });
  }

  days = ["الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
  cellValues: string[][] = [];

  // Define time slots without repetition
  timeSlots: string[] = [
    "08:40",
    "09:00",
    "09:20",
    "09:40",
    "10:00",
    "10:20",
    "10:40",
    "11:00",
    "11:20",
    "11:40",
    "12:00",
    "12:20",
    "12:40",
    "13:00",
    "13:20",
    "13:40",
    "14:00",
    "14:20",
    "14:40",
    "15:00",
    "15:20", //, '15:40', '16:00'
  ];

  max: number = 4;
  centres = [
    {
      id: 1,
      name: "المركز 1",
      salles: [
        { id: 1, name: "القاعة 1" },
        { id: 2, name: "القاعة 2" },
        { id: 3, name: "القاعة 3" },
        { id: 4, name: "القاعة 4" },
      ],
    },
    {
      id: 2,
      name: "المركز 2",
      salles: [{ id: 5, name: "القاعة 5" }],
    },
  ];

  salles: any[] = []; // القاعات المعروضة حاليا
  selectedCentre: number = null;
  selectedSalle: number = null;

  onCentreChange() {
    const centre = this.centres.find((c) => c.id === +this.selectedCentre);
    this.salles = centre ? centre.salles : [];
    this.selectedSalle = null; // نفرغ الاختيار القديم
  }
  // 👉 Cette méthode est appelée quand l'utilisateur choisit une salle
  onSalleChange() {
    console.log(this.selectedSalle);
    if (this.selectedSalle) {
      this.loadMatrix();
    }
  }

  loadMatrix() {
    const prison = this.data.prison;
    const centre = String(this.selectedCentre);
    const salle = String(this.selectedSalle);

    // ✅ Affichage des paramètres dans la console
    console.log("Chargement de la matrice avec les paramètres suivants :");
    console.log("Prison:", prison);
    console.log("Centre:", centre);
    console.log("Salle:", salle);

    // Appel du service
    this.prisonerVisitorService
      .getMatrix(prison, centre, salle)
      .subscribe((matrix) => {
        this.cellValues = matrix;
        console.log("Matrice reçue :", matrix);
      });
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { prison: Prison },
    private prisonerVisitorService: PrisonerVisitorService
  ) {
    console.log("data ", this.data);
  }

  getCellStyle(i: number, j: number): string {
    const value = this.cellValues[i] && +this.cellValues[i][j];

    // si vide → cellule normale
    if (value === undefined || value === null || value === 0) {
      return "cell";
    }

    const isMinValue = this.isMinValueForCell(i, j);

    // valeur max → rouge
    if (value >= this.max) {
      return "red-cell";
    }
    // valeur minimum → verte
    else if (isMinValue) {
      return "green-cell";
    }

    // autres valeurs → jaune gap
    return "gap-cell";
  }

  isMinValueForCell(rowIndex: number, columnIndex: number): boolean {
    const row = this.cellValues[rowIndex];

    if (!row || row.length <= columnIndex) {
      // Handle the case where the row or column doesn't exist
      return false;
    }

    const cellValue = +row[columnIndex];
    const columnValues = this.cellValues.map((row) => +row[columnIndex]);
    const uniqueNonZeroValues = [
      ...new Set(columnValues.filter((value) => value !== 0)),
    ];

    // Sort unique non-zero values in ascending order
    const sortedNonZeroValues = uniqueNonZeroValues.sort((a, b) => a - b);

    // Find the minimum value (considering non-zero values)
    const minValue = sortedNonZeroValues[0];

    return cellValue === minValue;
  }

  isMaxValueForCell(rowIndex: number, columnIndex: number): boolean {
    const row = this.cellValues[rowIndex];

    if (!row || row.length <= columnIndex) {
      // Handle the case where the row or column doesn't exist
      return false;
    }

    const cellValue = +row[columnIndex];
    const columnValues = this.cellValues.map((row) => +row[columnIndex]);
    const uniqueNonZeroValues = [
      ...new Set(columnValues.filter((value) => value !== 0)),
    ];

    // Sort unique non-zero values in ascending order
    const sortedNonZeroValues = uniqueNonZeroValues.sort((a, b) => b - a);

    // Find the minimum value (considering non-zero values)
    const minValue = sortedNonZeroValues[0];

    return cellValue === minValue;
  }
}
