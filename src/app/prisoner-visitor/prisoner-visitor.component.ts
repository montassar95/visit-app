import { Component, Inject, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormArray,
  Validators,
  ValidatorFn,
  AbstractControl,
} from "@angular/forms";
import { PrisonerVisitor } from "../model/prisoner-visitor.model";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import Swal from "sweetalert2";
import { ActivatedRoute } from "@angular/router";
import { MAT_DIALOG_DATA, MatDialog } from "@angular/material/dialog";
import { CalendarComponent } from "../calendar/calendar.component";
import { Overlay } from "@angular/cdk/overlay";
import { filter, switchMap, tap } from "rxjs/operators";
import { Prison } from "../model/prison.model";
import { Visitor } from "../model/visitor.model";

@Component({
  selector: "app-prisoner-visitor",
  templateUrl: "./prisoner-visitor.component.html",
  styleUrls: ["./prisoner-visitor.component.scss"],
})
export class PrisonerVisitorComponent implements OnInit {
  idPrisoner: string;
  visitorForm: FormGroup;
  prisonerForm: FormGroup;
  selectedDay: string;
  selectedTime: string;
  visitors: Visitor[] = [];
  prison: Prison = { codeGouvernorat: null, codePrison: null, name: null }; // Initialize the object;
  type: number;

  isEmptyListAmen: boolean;
  isLoading: boolean;
  hasError = false;
  photo: string;
  relationshipList = [
    "الأم",
    "الأب",
    "الأخ",
    "الأخت",
    "الإبن",
    "الإبنة",
    "الزوجة",
    "الزوج",
    "الخال",
    "الخالة",
    "الجد",
    "الجدة",
    "العم",
    "العمة",
    "الصهر",
    "الحفيد",
    "الحفيدة",
    "ترخيص",
    "مضمون ولادة",
    "بطاقة تعريف مدرسية",
  ];
  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService,
    private activatedRoute: ActivatedRoute,
    private dialog: MatDialog,
    private overlay: Overlay,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.prisonerForm = this.prisonerVisitorService.createPrisonerForm();

    this.visitorForm = this.fb.group(
      {
        idPrisoner: [
          null,
          { validators: [Validators.required], updateOn: "blur" },
        ],

        firstName: [null, [Validators.required]], // First Name
        fatherName: [null, [Validators.required]], // Father's Name
        grandFatherName: [null, [Validators.required]], // Grandfather's Name
        lastName: [null, [Validators.required]], // Lastname

        codeGouvernorat: [null, [Validators.required]],
        codePrison: [null, [Validators.required]],
        namePrison: [null, [Validators.required]],
        codeResidance: [null, [Validators.required]],
        anneeResidance: [null, [Validators.required]],
        statutResidance: [null, [Validators.required]],
        numDetention: [null, [Validators.required]],
        eventDate: [null, [Validators.required]],

        etat: [null, [Validators.required]],
        codeNationalite: [null, [Validators.required]],

        affaires: [null, [Validators.required]],
        room: [null],

        day: [null, [Validators.required]],
        time: [null, [Validators.required]],
        centre: [null, [Validators.required]],
        salle: [null, [Validators.required]],
        visitorsDto: this.fb.array([]),
      },
      {
        validators: [this.visitorsDtoLengthValidator()],
      }
    );

    this.subscribeToIdPrisonerValueChanges();
    //this.subscribeToIdAccountValueChanges();

    const dialogData = this.data as { idPrisoner: string; type: number };

    this.idPrisoner = dialogData.idPrisoner;
    this.type = dialogData.type;
    console.log("dialogData");
    console.log(dialogData);

      if (this.idPrisoner) {
        this.prisonerVisitorService.getPrisonerFromPenal(this.idPrisoner).subscribe({
          next: (data) => {
            if (data) {
              this.prisonerForm.patchValue(data, { emitEvent: false });
              const codeImage = this.prisonerVisitorService.buildCodeImage(
                data.codeGouvernorat,
                data.codePrison,
                data.eventDate,
                data.codeResidance
              );
             this.prisonerVisitorService.getPhoto(codeImage).subscribe((img) => {
                this.photo = img;
              });
              this.populateVisitorForm(data);
            }
          },
          error: () => {},
        });
      }
    // if (this.idPrisoner) {
    //   this.prisonerVisitorService
    //     .getPrisonerVisitor(this.idPrisoner)
    //     .subscribe((data) => {
    //       console.log("yess");
    //       console.log(data);

    //       if (data) {
    //         this.prisonerForm.patchValue(data, { emitEvent: false });
    //         // 1. Charger le formulaire
    //         this.populateVisitorForm(data);

    //         // 2. Construire le codeImage
    //         const codeImage = this.buildCodeImage(
    //           data.codeGouvernorat,
    //           data.codePrison,
    //           data.eventDate,
    //           data.codeResidance
    //         );

    //         // 3. Afficher l'image
    //         this.getPhoto(codeImage);
    //       }
    //     });
    // } 
    else {
      this.visitorForm.reset();
      this.visitorsDto.clear();
    }

 
  }

  visitorsDtoLengthValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const visitorsDto = control.get("visitorsDto").value;
      if (visitorsDto && visitorsDto.length > 0) {
        return null; // Validation passes if length is greater than 0
      }
      return { visitorsDtoLength: true }; // Validation fails
    };
  }

  eightDigitValidator: ValidatorFn = (
    control: AbstractControl
  ): { [key: string]: any } | null => {
    const value = control.value;

    // Check if the value is exactly 8 digits
    if (value && /^\d{8}$/.test(value)) {
      return null; // Valid
    } else {
      return { eightDigits: true }; // Invalid
    }
  };

  get visitorsDto() {
    return this.visitorForm.get("visitorsDto") as FormArray;
  }
  get day() {
    return this.visitorForm.get("day");
  }
  get time() {
    return this.visitorForm.get("time");
  }
  get centre() {
    return this.visitorForm.get("centre");
  }
  get salle() {
    return this.visitorForm.get("salle");
  }
  get codeGouvernorat() {
    return this.visitorForm.get("codeGouvernorat");
  }
  get codePrison() {
    return this.visitorForm.get("codePrison");
  }
  get namePrison() {
    return this.visitorForm.get("namePrison");
  }
  get codeResidance() {
    return this.visitorForm.get("codeResidance");
  }
  get eventDate() {
    return this.visitorForm.get("eventDate");
  }

  get anneeResidance() {
    return this.visitorForm.get("anneeResidance");
  }
  get statutResidance() {
    return this.visitorForm.get("statutResidance");
  }
  get etat() {
    return this.visitorForm.get("etat");
  }
  get codeNationalite() {
    return this.visitorForm.get("codeNationalite");
  }
  get room() {
    return this.visitorForm.get("room");
  }
  get affaires() {
    return this.visitorForm.get("affaires");
  }

  public subscribeToIdPrisonerValueChanges() {
    const idPrisonerControl = this.visitorForm.get("idPrisoner");

    idPrisonerControl.valueChanges
      .pipe(
        tap(() => this.clearFormControls()),
        filter((idPrisoner: string) => idPrisoner && idPrisoner.length > 0),
        switchMap((idPrisoner: string) =>
          this.prisonerVisitorService.getPrisonerVisitor(idPrisoner)
        )
      )
      .subscribe((prisonerVisitors) => {
        console.log(prisonerVisitors);
        this.prison.codeGouvernorat = null;
        this.prison.codePrison = null;
        this.prison.name = null;
        if (prisonerVisitors) {
          this.setFormValues(prisonerVisitors);
        }
      });
  }

  private clearFormControls() {
    const controlsToClear = [
      "firstName",
      "fatherName",
      "grandFatherName",
      "lastName",
      "codeGouvernorat",
      "codePrison",
      "namePrison",
      "codeResidance",
      "anneeResidance",
      "statutResidance",
      "numDetention",
      "eventDate",
      "etat",
      "codeNationalite",
      "room",
      "affaires",
      "day",
      "time",
      "centre",
      "salle",
      "visitorsDto",
    ];

    controlsToClear.forEach((controlName) => {
      if (controlName == "visitorsDto") this.visitorsDto.clear();
      else this.visitorForm.get(controlName).setValue(null);
    });
  }

  private setFormValues(prisonerVisitors: PrisonerVisitor) {
    const formControlNames = [
      "firstName",
      "fatherName",
      "grandFatherName",
      "lastName",
      "codeGouvernorat",
      "codePrison",
      "namePrison",
      "codeResidance",
      "anneeResidance",
      "statutResidance",
      "numDetention",
      "eventDate",
      "etat",
      "codeNationalite",
      "room",
      "affaires",
      "day",
      "time",
      "centre",
      "salle",
      "visitorsDto",
    ];

    formControlNames.forEach((controlName) => {
      if (controlName != "visitorsDto")
        this.visitorForm
          .get(controlName)
          .setValue(prisonerVisitors[controlName]);
    });

    /*switch(this.type) {
      case 1:
      console.log('type1 = ', this.type)
      this.statutResidance.setValue("E");
      break;
      case 2:
        console.log('type2 = ', this.type)
        this.statutResidance.setValue("M")
        break;
      case 5:
        console.log('type5 = ', this.type)
        this.statutResidance.setValue("L")
        break;
      
    }*/

    console.log(this.type);
    if (this.type == 3) {
      this.day.setValidators([Validators.required]);
      this.time.setValidators([Validators.required]);
      this.day.updateValueAndValidity();
      this.time.updateValueAndValidity();
    }

    if (this.statutResidance.value == "O") {
      this.day.setValidators([Validators.required]);
      this.time.setValidators([Validators.required]);
      this.day.updateValueAndValidity();
      this.time.updateValueAndValidity();
    }

    this.visitorsDto.clear();
    prisonerVisitors.visitorsDto.forEach((e) => {
      this.visitorsDto.push(
        this.fb.group({
          idVisitor: [e.idVisitor],
          firstName: [e.firstName, [Validators.required]],
          fatherName: [e.fatherName, [Validators.required]],
          grandFatherName: [e.grandFatherName],
          lastName: [e.lastName, [Validators.required]],
          phone: [e.phone, [this.eightDigitValidator]],
          relationship: [e.relationship, [Validators.required]],
        })
      );
    });

    if (
      this.codeGouvernorat.value &&
      this.codePrison.value &&
      this.namePrison.value
    ) {
      this.prison.codeGouvernorat = this.codeGouvernorat.value;
      this.prison.codePrison = this.codePrison.value;
      this.prison.name = this.namePrison.value;

      console.log(this.prison);
    }
  }

  /*private subscribeToIdAccountValueChanges() {
    const idAccountControl = this.visitorForm.get('idAccount');
    
    idAccountControl.valueChanges.pipe(
      tap(() => this.visitorsDto.clear()),
      switchMap((idAccount: string) => this.prisonerVisitorService.getListVisitors(idAccount))
    ).subscribe(visitors => {
      visitors.forEach(e => {
        const v = this.fb.group({
          idVisitor: [e.idVisitor],
          firstName: [e.firstName],
          fatherName: [e.fatherName],
          grandFatherName: [e.grandFatherName],
          lastName: [e.lastName],
          phone: [e.phone],
          relationship: [e.relationship],
        })
        //this.subscribeToIdVisitorValueChanges(v)
        this.visitorsDto.push(v)  
      })
    });      
  }*/

  /*private subscribeToIdVisitorValueChanges(visitor: FormGroup) {
    const idVisitorControl = visitor.get('idVisitor');
    const firstNameControl = visitor.get('firstName');
    const fatherNameControl = visitor.get('fatherName');
    const grandFatherNameControl = visitor.get('grandFatherName');
    const lastNameControl = visitor.get('lastName');
    const phone = visitor.get('phone');

    idVisitorControl.valueChanges.subscribe((idVisitor: string) => {
      this.prisonerVisitorService.getVisitor(idVisitor).subscribe(visitor => {
        firstNameControl.setValue(visitor.firstName);
        fatherNameControl.setValue(visitor.fatherName);
        grandFatherNameControl.setValue(visitor.grandFatherName);
        lastNameControl.setValue(visitor.lastName);
        phone.setValue(visitor.idPrisoner);
      });
    });
  }*/

  addVisitor() {
    const visitorsArray = this.visitorForm.get("visitorsDto") as FormArray;
    const visitor = this.fb.group({
      idVisitor: [null],
      firstName: [null, [Validators.required]], // First Name
      fatherName: [null, [Validators.required]], // Father's Name
      grandFatherName: [null], // Grandfather's Name
      lastName: [null, [Validators.required]], // Last Name
      phone: [null, [Validators.required, this.eightDigitValidator]],
      relationship: [null, [Validators.required]],
    });
    //this.subscribeToIdVisitorValueChanges(visitor);
    visitorsArray.push(visitor);
  }

  populateVisitorForm(prisonerVisitors: PrisonerVisitor) {
    this.visitorForm.patchValue(prisonerVisitors, { emitEvent: false });
    console.log("this.visitorForm.value");
    console.log(this.visitorForm.value);
    prisonerVisitors.visitorsDto.forEach((e) => {
      this.visitorsDto.push(
        this.fb.group({
          idVisitor: [e.idVisitor],
          firstName: [e.firstName],
          fatherName: [e.fatherName],
          grandFatherName: [e.grandFatherName],
          lastName: [e.lastName],
          phone: [e.phone, [this.eightDigitValidator]],
          relationship: [e.relationship],
        })
      );
    });

    if (
      this.codeGouvernorat.value &&
      this.codePrison.value &&
      this.namePrison.value
    ) {
      this.prison.codeGouvernorat = this.codeGouvernorat.value;
      this.prison.codePrison = this.codePrison.value;
      this.prison.name = this.namePrison.value;

      console.log(this.prison);
    }
  }

  removeVisitor(index: number) {
    const visitorsArray = this.visitorForm.get("visitorsDto") as FormArray;
    Swal.fire({
      title: "هل أنت متأكد من الحذف",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText: "<b>لا</b>",
      confirmButtonText: "<b>نعم</b>",
    }).then((result) => {
      if (result.isConfirmed) {
        visitorsArray.removeAt(index);
      }
    });
  }

  openCalendarPopup() {
  const dialogRef = this.dialog.open(CalendarComponent, {
    width: "90vw", // pleine largeur de la fenêtre
    height: "98vh", // pleine hauteur de la fenêtre
    maxWidth: "100vw",
    maxHeight: "100vh",

    // maxWidth: "1200px", // optionnel : largeur max pour grand écran
    // maxHeight: "800px", // optionnel : hauteur max
    scrollStrategy: this.overlay.scrollStrategies.block(), // Empêche le scroll de la page pendant l'ouverture
    data: { prison: this.prison }, // Passe les données de la prison au composant Calendar
  });

    dialogRef.componentInstance.cellClick.subscribe(
      (event: { day: string; time: string; centre: string; salle: string }) => {
        this.statutResidance.setValue("O");
        this.onCellClicked(event); // event فيه centre و salle أيضًا
        dialogRef.close();
      }
    );
  }

  onCellClicked(event: {
    day: string;
    time: string;
    centre: string;
    salle: string;
  }) {
    console.log("event");
    console.log(event);
    this.day.setValue(event.day);
    this.time.setValue(event.time);
    this.centre.setValue(event.centre);
    this.salle.setValue(event.salle);
  }

  searchVisitorsByAmen(
    codeGouvernorat: AbstractControl,
    codePrison: AbstractControl,
    codeResidance: AbstractControl
  ) {
    this.isLoading = true;
    this.prisonerVisitorService
      .getVisitors(codeGouvernorat.value, codePrison.value, codeResidance.value)
      .subscribe(
        (v) => {
          this.visitors = v;
          if (v.length > 0) {
            this.isEmptyListAmen = false;
          } else {
            this.isEmptyListAmen = true;
          }
          this.isLoading = false;
          this.hasError = false;
        },
        (err) => {
          this.isLoading = false;
          this.hasError = true;
        }
      );
  }

  saveVisitorData() {
    // Implement the logic to save visitor data here
    const formData = this.visitorForm.value;
    console.log("formData");
    console.log(formData); // For testing, log the form data

    this.isLoading = true;
    this.prisonerVisitorService.savePrisonerVisitor(formData).subscribe(
      (prVisi) => {
        this.isLoading = false;
        console.log("submiti");
        Swal.fire({
          position: "center",
          icon: "success",
          title: "تم التسجيل بنجاح",
          showConfirmButton: false,
          timer: 1300,
        });
      },
      (err) => {
        this.isLoading = false;
        Swal.fire({
          icon: "error",
          title: "خطأ!",
          text: " لم يتم التسجيل",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    );
  }

  getPhoto(codeImage: string) {
    console.log(this.prison);
    this.prisonerVisitorService.trouverAmenPhoto(codeImage).subscribe({
      next: (photoData) => {
        // On suppose que l'image est dans photoData.result.image
        if (photoData && photoData.result && photoData.result.image) {
          this.photo = "data:image/jpeg;base64," + photoData.result.image;
        } else {
          this.photo = "assets/cameraa.png"; // image par défaut
        }
      },
      error: (err) => {
        console.error("Erreur lors de la récupération de la photo", err);
        this.photo = "assets/cameraa.png"; // image par défaut en cas d'erreur
      },
    });
  }

  private buildCodeImage(
    codeGouvernorat: string,
    codePrison: string,
    eventDate: any,
    codeResidance: string
  ): string {
    // Formatter la date en yyyymmdd
    let yyyymmdd = "";
    if (eventDate) {
      const date = new Date(eventDate);
      yyyymmdd =
        date.getFullYear().toString() +
        ("0" + (date.getMonth() + 1)).slice(-2) +
        ("0" + date.getDate()).slice(-2);
    }

    // Afficher chaque partie
    console.log("Gouvernorat:", codeGouvernorat);
    console.log("Prison:", codePrison);
    console.log("Date (yyyymmdd):", yyyymmdd);
    console.log("Résidence:", codeResidance);

    // Concaténation finale
    const codeImage = `${codeGouvernorat}${codePrison}${yyyymmdd}${codeResidance}`;
    console.log("Code complet:", codeImage);

    return codeImage;
  }

  
}
