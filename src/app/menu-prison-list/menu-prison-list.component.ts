import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ValidatorFn } from '@angular/forms';
import { Prison } from '../model/prison.model';
import { PrisonerVisitorService } from '../service/prisoner-visitor.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-menu-prison-list',
  templateUrl: './menu-prison-list.component.html',
  styleUrls: ['./menu-prison-list.component.scss']
})
export class MenuPrisonListComponent implements OnInit {

  listForm!: FormGroup;
  @Output() formSubmitted = new EventEmitter<any>();

  type: number;

  // Define an array of prison options
  prisons: Prison[] /*= [{
    "codeGouvernorat": "24",
    "codePrison": "01",
    "name": "منوبـــــة"
  }];*/

  constructor(private fb: FormBuilder,
              private prisonerVisitorService: PrisonerVisitorService,
              public activatedRoute: ActivatedRoute) {}

  ngOnInit() {
    // Initialize the form with default values
    this.listForm = this.fb.group({
      prison: [null, Validators.required], // Add the prison control
      listeType: [null, Validators.required],
      statutSMS: [null, Validators.required],
      from: [
        this.getCurrentDate(),
        [Validators.required, this.dateRangeValidator],
      ], // Add the dateRangeValidator here
      to: [
        this.getCurrentDate(),
        [Validators.required, this.dateRangeValidator],
      ], // Add the dateRangeValidator here
    });

    //Charger les prisons depuis le service
    // this.prisonerVisitorService
    //   .getAllPrisons()
    //   .subscribe((prisons) => (this.prisons = prisons));
     this.prisons = [this.prisonerVisitorService.getPrison()];
    //this.listForm.patchValue(this.Json)

    this.activatedRoute.params.subscribe((params) => {
      this.type = +params["type"];
      this.listeType.setValue(null);
      if (this.type == 0) {
        console.log("type == ", this.type);
        this.statutSMS.setValue("WAIT");
      } else {
        this.statutSMS.setValue(null);
      }
    });
  }

  get prison() {
    return this.listForm.get('prison');
  }

  get listeType() {
    return this.listForm.get('listeType');
  }

  get statutSMS() {
    return this.listForm.get('statutSMS');
  }
  get from() {
    return this.listForm.get('from');
  }
  get to() {
    return this.listForm.get('to');
  }
  onSubmit() {
    this.formSubmitted.emit(this.listForm.value);
  }

  getCurrentDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = (today.getMonth() + 1).toString().padStart(2, '0');
    const day = today.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // Your dateRangeValidator function remains the same
  private dateRangeValidator: ValidatorFn = (): { [key: string]: any } | null => {
    let invalid = false;
    const from = this.listForm && this.listForm.get("from").value;
    const to = this.listForm && this.listForm.get("to").value;
    if (from && to) {
      invalid = new Date(from).valueOf() > new Date(to).valueOf();
    }
    return invalid ? { invalidRange: { from, to } } : null;
  };
}