import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserAuthService } from '../../services/user-auth.service';
import { UserService } from '../../services/user.service';
import { PrisonerVisitorService } from 'src/app/service/prisoner-visitor.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  loginForm: FormGroup;
  showSnackbar: boolean = false;

  constructor(private formBuilder: FormBuilder,
              private userService: UserService,
              private userAuthService: UserAuthService,
               private prisonerVisitorService: PrisonerVisitorService,
              private router: Router) { }

  ngOnInit() {

    
    /*if(this.userService.roleMatch(['UserPrison']))
      this.router.navigateByUrl('salleops/statistiques');
    else if (this.userService.roleMatch(['UserCentrale', 'Admin']))
      this.router.navigateByUrl('salleops/dashboard');
    else if (this.userService.roleMatch(['UserMineur']))
      this.router.navigateByUrl('salleops/statistiques-mineurs');*/


    this.loginForm = this.formBuilder.group({
      userName: ['', Validators.required],
      userPassword: ['', Validators.required]
    })
  }


  
  heart() {
    const element = document.getElementById("leader") as HTMLElement;
    element.classList.add("heart");
  
    setTimeout(() => {
      element.classList.remove("heart");
    }, 1600);
  }

  login(){
    console.log(this.loginForm.value)
    this.heart();
    
    /////////////////////////////
   if (
     this.loginForm.value.userName === "manouba" &&
     this.loginForm.value.userPassword === "123456"
   ) {
     const prisonManouba = {
       codeGouvernorat: "24",
       codePrison: "01",
       name: "منوبـــــة",
     };
     this.prisonerVisitorService.setPrison(prisonManouba); // stocker la prison dans le service
     this.router.navigateByUrl("/prisoners-list/3");
   } else if (
     this.loginForm.value.userName === "mornaguia" &&
     this.loginForm.value.userPassword === "123456"
   ) {
     const prisonMonnaguia = {
       codeGouvernorat: "24",
       codePrison: "03",
       name: "المرناقية",
     };
     this.prisonerVisitorService.setPrison(prisonMonnaguia); // stocker la prison dans le service
     this.router.navigateByUrl("/prisoners-list/3");
   } else {
     // Optionnel: message d'erreur si login incorrect
     alert("Nom d’utilisateur ou mot de passe incorrect");
   }


    ////////////////////////////

    /*this.userService.login(this.loginForm.value).subscribe(
      (response: any) => {
        console.log(response)
        
        this.userAuthService.setIdentity(response.user.userName, response.user.userFirstName, response.user.userLastName)
        this.userAuthService.setRoles(response.user.role);
        this.userAuthService.setToken(response.jwtToken);
        this.userAuthService.setPrison(response.user.prison)
        
        if(this.userService.roleMatch(['Admin', 'UserCentral'])) {
          this.router.navigateByUrl('salleops/dashboard');
        } else if(this.userService.roleMatch(['UserPrison'])) {
          this.router.navigateByUrl('salleops/statistiques');
        } else if(this.userService.roleMatch(['UserMineur'])) {
          this.router.navigateByUrl('salleops/statistiques-mineurs');
        }
       
      },
      (error) => {
        console.log(error);
        if (error.status === 401) 
          this.showSnack()
      }
    );*/
  }

  showSnack() {
    this.showSnackbar = true;
    setTimeout(() => { 
      this.showSnackbar = false; 
    }, 3000);
  }

}
