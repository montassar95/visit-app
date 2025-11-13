import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
  Router,
} from '@angular/router';
import { Observable } from 'rxjs';
import { UserAuthService } from './services/user-auth.service';
import { UserService } from './services/user.service';


@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(
    private userAuthService: UserAuthService,
    private router: Router,
    private userService: UserService
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {

      
      
      if (this.userAuthService.getToken() !== null) {
        const role = route.data['roles'] as Array<string>;
  
        if (role) {
          const match = this.userService.roleMatch(role);
  
          if (match) {
            return true;
          } else {
            if(this.userService.roleMatch(['UserPrison']))
              this.router.navigateByUrl('salleops/statistiques');
            else if (this.userService.roleMatch(['UserCentrale', 'Admin']))
              this.router.navigateByUrl('salleops/dashboard');
            else if (this.userService.roleMatch(['UserMineur']))
              this.router.navigateByUrl('salleops/statistiques-mineurs');
            return false;
          }
        }
      }
      this.router.navigateByUrl('')
    return false;
  }
}
