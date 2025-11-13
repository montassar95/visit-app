import { Component, EventEmitter, OnInit, Output } from "@angular/core";
import {
  FormGroup,
  FormBuilder,
  Validators,
  ValidatorFn,
} from "@angular/forms";
import { Prison } from "../model/prison.model";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { DatePipe } from "@angular/common";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-depot-select",
  templateUrl: "./depot-select.component.html",
  styleUrls: ["./depot-select.component.scss"],
})
export class DepotSelectComponent implements OnInit {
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
    this.dateForm = this.fb.group({
      prison: [null, Validators.required],
      from: [null, [Validators.required, this.dateRangeValidator]],
      to: [null, [Validators.required, this.dateRangeValidator]],
      nom: [""],
      prenom: [""],
      nomPere: [""],
      mouvementType: ["nouveauEntree", Validators.required], // valeur par défaut : دخول جدد
    });

     this.prisons = [this.prisonerVisitorService.getPrison()];
    //Charger les prisons depuis le service
    // this.prisonerVisitorService
    //   .getAllPrisons()
    //   .subscribe((prisons) => (this.prisons = prisons));



      
    this.activatedRoute.params.subscribe((params) => {
      this.type = +params["type"];
      if (this.type == 3) {
        const today = new Date();
        const formattedToday = this.datePipe.transform(today, "yyyy-MM-dd");
        this.fromControl.setValue(formattedToday);
        this.toControl.setValue(formattedToday);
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
    return this.dateForm.get("from");
  }

  get toControl() {
    return this.dateForm.get("to");
  }

  // Your dateRangeValidator function remains the same
  private dateRangeValidator: ValidatorFn = (): {
    [key: string]: any;
  } | null => {
    let invalid = false;
    const from = this.dateForm && this.dateForm.get("from").value;
    const to = this.dateForm && this.dateForm.get("to").value;
    if (from && to) {
      invalid = new Date(from).valueOf() > new Date(to).valueOf();
    }
    return invalid ? { invalidRange: { from, to } } : null;
  };
}
