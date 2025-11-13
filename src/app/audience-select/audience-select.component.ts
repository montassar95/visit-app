import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Prison } from '../model/prison.model';
import { PrisonerVisitorService } from '../service/prisoner-visitor.service';

@Component({
  selector: "app-audience-select",
  templateUrl: "./audience-select.component.html",
  styleUrls: ["./audience-select.component.scss"],
})
export class AudienceSelectComponent implements OnInit {
  dateForm!: FormGroup;
  @Output() formSubmitted = new EventEmitter<any>();

  // Define an array of prison options
  prisons: Prison[]; /*= [{
    "codeGouvernorat": "24",
    "codePrison": "01",
    "name": "منوبـــــة"
  }];*/
  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService
  ) {}

  ngOnInit() {
    // Initialize the form with default values
    this.dateForm = this.fb.group({
      prison: [null, Validators.required], // Add the prison control

      idPrisoner: [null], // عدد المذكرة
      numeroEcrou: [null], // عدد الإيقاف

      nom: [null],
      prenom: [null],
      nomPere: [null],
    });

      // this.prisonerVisitorService.getAllPrisons().subscribe(prisons => {
      //    this.prisons = prisons;
      // })
   this.prisons = [this.prisonerVisitorService.getPrison()];
  }

  get day() {
    return this.dateForm.get("day");
  }

  onSubmit() {
    this.formSubmitted.emit(this.dateForm.value);
  }
}
