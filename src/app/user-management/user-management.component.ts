import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { UserService } from '../auth/services/user.service';
import { Prison } from '../model/prison.model';
import { User } from '../model/user.model';
import { PrisonerVisitorService } from '../service/prisoner-visitor.service';

@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.scss']
})
export class UserManagementComponent implements OnInit {

  userForm: FormGroup;
  listePrison: Prison[] = [];

  rolesList = [
    {id: 1, label: 'محدد الزوار و المواعيد'},
    {id: 2, label: 'مدقق'},
    {id: 3, label: 'محدد و مدقق'},
    {id: 4, label: 'مسؤول التطبيقة'}
  ]



  test = [
    {
        "userName": "blh",
        "userFirstName": "oussama",
        "userLastName": "belhouichet",
        "userPassword1": "123456",
        "userPassword2": "123456",
        "prison": {
            "codeGouvernorat": "24",
            "codePrison": "01",
            "name": "منوبـــــة"
        },
        "role": {
            "id": 4,
            "label": "مسؤول التطبيقة"
        }
    },
    {
      "userName": "monta",
      "userFirstName": "montassar",
      "userLastName": "trabelsi",
      "userPassword1": "123456",
      "userPassword2": "123456",
      "prison": {
          "codeGouvernorat": "20",
          "codePrison": "01",
          "name": "مـنـــوبـة"
      },
      "role": {
          "id": 2,
          "label": "مدقق"
      }
  },
]


  constructor(private formBuilder: FormBuilder,
              private prisonerVisitorService: PrisonerVisitorService,
              private userService: UserService) { }

  ngOnInit() {
    this.userForm = this.formBuilder.group({
      usersList: this.formBuilder.array([]),
    })

    this.test.forEach(e => {
      this.injectUserListe(e)
    })
    // Combine both observables
    /*const combinedObservables = forkJoin(
      this.selectionPrisonService.getPrisons(),
      this.selectionPrisonService.getPrisonMineurs()
    );*/

    // Subscribe to the combined observables
    /*combinedObservables.subscribe(([prisons, prisonMineurs]) => {
      this.listePrison = [...prisons, ...prisonMineurs];
    });*/

    // this.prisonerVisitorService.getAllPrisons().subscribe(data => {
    //   this.listePrison = data;
    // })
     this.listePrison = [this.prisonerVisitorService.getPrison()];
    /*this.userService.getAllUsers().subscribe(
      data => {
        data.forEach(e => {
          this.injectUserListe(e)
        })
      }
    )*/

  }

  get usersList() {
    return this.userForm.controls["usersList"] as FormArray;
    
  }

   /* User */
   addUser() {
     
     const user = this.formBuilder.group({
       userName: [null, [Validators.required]],
       userFirstName: [null, [Validators.required]],
       userLastName: [null, [Validators.required]],
       userPassword1: [null, [Validators.required]],
       userPassword2: [null, [Validators.required]],
       prison: [null, [Validators.required]],
       role: [null, [Validators.required]]
     });
     this.usersList.push(user);
    
  }
  
  removeUser(userIndex: number) {
    Swal.fire({
      title: 'هل أنت متأكد من الحذف',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'لا',
      confirmButtonText: 'نعم'
    }).then((result) => {
      if (result.isConfirmed) {
        this.usersList.removeAt(userIndex);
      }
    })
  }


  

  injectUserListe(u: User) {
    const user = this.formBuilder.group({
      userName: [u.userName, [Validators.required]],
      userFirstName: [u.userFirstName, [Validators.required]],
      userLastName: [u.userLastName, [Validators.required]],
      userPassword1: [null],
      userPassword2: [null],
      prison: [u.prison, [Validators.required]],
      role: [u.role, [Validators.required]]
    });
    this.usersList.push(user);
  }

  submitUser() {
    console.log(this.usersList.value)
    this.userService.saveAllUsers(this.usersList.value).subscribe(
      data => {
        Swal.fire({
          position: 'center',
          icon: 'success',
          title: 'تم التسجيل بنجاح',
          showConfirmButton: false,
          timer: 1500,
        })
      }, er => {
        Swal.fire({
          icon: 'error',
          title: '! هناك خطأ ما',
          confirmButtonColor: 'rgb(2, 121, 213)',
          confirmButtonText: 'OK',
        })
      }
    )
  }

  
}
