import { Component, EventEmitter, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Prison } from "../model/prison.model";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";

@Component({
  selector: "app-date-visit-select",
  templateUrl: "./date-visit-select.component.html",
  styleUrls: ["./date-visit-select.component.scss"],
})
export class DateVisitSelectComponent implements OnInit {
  dateForm!: FormGroup;

  @Output() formSubmitted = new EventEmitter<any>();

  // Liste des prisons
  prisons: Prison[] = [];

  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService
  ) {}

  ngOnInit(): void {
    // Initialisation du formulaire
    this.dateForm = this.fb.group({
      prison: [null, Validators.required],
      visitType: ["sansVisit", Validators.required], // sans visite par défaut
      day: [null],
      time: [null],
      nom: [null],
      prenom: [null],
      nomPere: [null],
    });

      //Charger les prisons depuis le service
     // this.prisonerVisitorService.getAllPrisons().subscribe(prisons => this.prisons = prisons);

      this.prisons = [this.prisonerVisitorService.getPrison()];

    // Masquer day et time si "بدون زيارة"
    this.dateForm.get("visitType").valueChanges.subscribe((value) => {
      if (value === "sansVisit") {
        this.dateForm.patchValue({ day: null, time: null });
      }
    });
  }

  // Getter pratique pour day
  get day() {
    return this.dateForm.get("day");
  }

  // Méthode appelée à l'envoi du formulaire
  onSubmit(): void {
    if (this.dateForm.valid) {
      const formValue = { ...this.dateForm.value };

      // Transformer visitType en code
      formValue.visitType = formValue.visitType === "avecVisit" ? 4 : 3;

      this.formSubmitted.emit(formValue);
      console.log("Formulaire envoyé:", formValue);
    }
  }
}
