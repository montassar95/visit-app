import { Component, EventEmitter, OnInit, Output } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ValidatorFn,
  Validators,
} from "@angular/forms";
import { Prison } from "../model/prison.model";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { ActivatedRoute } from "@angular/router";
import { DatePipe } from "@angular/common";

@Component({
  selector: "app-date-select",
  templateUrl: "./date-select.component.html",
  styleUrls: ["./date-select.component.scss"],
})
export class DateSelectComponent implements OnInit {
  dateForm!: FormGroup;
  @Output() formSubmitted = new EventEmitter<any>();
  type: number;
  prisons: Prison[];

  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService,
    private activatedRoute: ActivatedRoute,
    private datePipe: DatePipe
  ) {}

  ngOnInit() {
    // Initialize the form with all fields
    this.dateForm = this.fb.group({
      prison: [null, Validators.required],
      from: [null, [Validators.required, this.dateRangeValidator]], // Add the dateRangeValidator here
      to: [null, [Validators.required, this.dateRangeValidator]] ,// Add the dateRangeValidator here
      nom: [""],
      prenom: [""],
      nomPere: [""],
     
    });

    // Load prisons from service
    // this.prisonerVisitorService.getAllPrisons().subscribe((prisons) => {
    //   this.prisons = prisons;
    // });
     this.prisons = [this.prisonerVisitorService.getPrison()];


 
    // Set default dates if type == 3
      this.activatedRoute.params.subscribe(params => {
      this.type = +params['type'];
      if (this.type == 3) {
        console.log('type == ', this.type)
        const today = new Date();
        const formattedToday = this.datePipe.transform(today, 'yyyy-MM-dd');
        this.fromControl.setValue(formattedToday);
        this.toControl.setValue(formattedToday);
        this.fromControl.updateValueAndValidity();
        this.toControl.updateValueAndValidity();
      } else {
        this.fromControl.setValue(null);
        this.toControl.setValue(null);  
      }
    });
  }

  onSubmit() {
    this.formSubmitted.emit(this.dateForm.value);
  }

  get fromControl() {
    return this.dateForm.get('from');
  }

  get toControl() {
    return this.dateForm.get('to');
  }

  // Your dateRangeValidator function remains the same
  private dateRangeValidator: ValidatorFn = (): { [key: string]: any } | null => {
    let invalid = false;
    const from = this.dateForm && this.dateForm.get("from").value;
    const to = this.dateForm && this.dateForm.get("to").value;
    if (from && to) {
      invalid = new Date(from).valueOf() > new Date(to).valueOf();
    }
    return invalid ? { invalidRange: { from, to } } : null;
  };
}


 