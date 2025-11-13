import { DatePipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Prison } from '../model/prison.model';
import { PrisonerVisitorService } from '../service/prisoner-visitor.service';
import Swal from 'sweetalert2';
import { switchMap, tap } from 'rxjs/operators';

@Component({
  selector: 'app-sms-timing',
  templateUrl: './sms-timing.component.html',
  styleUrls: ['./sms-timing.component.scss']
})
export class SmsTimingComponent implements OnInit {

  smsPlanificationForm!: FormGroup;

  @Output() formSubmitted = new EventEmitter<any>();
  type: number;
  
  constructor(private formBuilder: FormBuilder,
              private prisonerVisitorService: PrisonerVisitorService) {}
           
  ngOnInit(): void {
    this.smsPlanificationForm = this.formBuilder.group({
      id: [''],
      typeOfMsg: ['', [Validators.required]],
      sunday: [false],
      monday: [false],
      tuesday: [false],
      wednesday: [false],
      thursday: [false],
      friday: [false],
      saturday: [false],
      startTime: ['', [Validators.required]],
      endTime: ['', [Validators.required]],
      activated: ['', [Validators.required]],
      content:['', [Validators.required]]
    }, 
    { 
      validator: [this.timeValidator(), this.atLeastOneDaySelectedValidator()] 
    });

  

    this.typeOfMsg.valueChanges.pipe(
      tap(smsPlanification => {
        console.log(smsPlanification);
    
        if (smsPlanification) {

          const typeOfMsgValue = this.smsPlanificationForm.get('typeOfMsg').value;
    
          // Reset the form (excluding 'id' and 'typeOfMsg')
          this.smsPlanificationForm.reset({ id: null, typeOfMsg: typeOfMsgValue }, { emitEvent: false });
        }
      }),
      switchMap((typeOfMsg: string) => this.prisonerVisitorService.getSmsTimingByTypeOfMsg(typeOfMsg))
      ).subscribe(smsPlanification => {
        console.log(smsPlanification)
        if(smsPlanification){
          this.smsPlanificationForm.setValue(smsPlanification, { emitEvent: false });
        }
    })

  }
    
  onSubmit() {
    const formData = this.smsPlanificationForm.value;
    console.log(formData); 

    this.prisonerVisitorService.saveSmsTiming(formData).subscribe(
      data => {
        console.log("submiti");
        Swal.fire({
          position: 'center',
          icon: 'success',
          title: 'تم التسجيل بنجاح',
          showConfirmButton: false,
          timer: 1300
        });
      },
      err => {
        Swal.fire({
          icon: 'error',
          title: 'خطأ!',
          text: ' لم يتم التسجيل',
          showConfirmButton: false,
          timer: 1500
        });
      });
    
    
  }
  

  get typeOfMsg() {
    return this.smsPlanificationForm.get('typeOfMsg');
  }

  get startTime() {
    return this.smsPlanificationForm.get('startTime');
  }

  get endTime() {
    return this.smsPlanificationForm.get('endTime');
  }

  get activated() {
    return this.smsPlanificationForm.get('activated');
  }

  atLeastOneDaySelectedValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const daysOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
      
      const selectedDays = daysOfWeek.filter(day => control.get(day) && control.get(day)!.value === true);
    
      if (selectedDays.length === 0) {
        return { 'atLeastOneDayRequired': true };
      }
    
      return null;
    };
  }

  timeValidator(): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const startTimeControl = formGroup.get('startTime');
      const endTimeControl = formGroup.get('endTime');
      
      const startTime = startTimeControl ? startTimeControl.value : null;
      const endTime = endTimeControl ? endTimeControl.value : null;;
  
      if (startTime && endTime && startTime > endTime) {
        return { 'invalidTimeRange': true };
      }
      return null;
    };
  }
}
