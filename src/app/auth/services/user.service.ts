import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { UserAuthService } from "./user-auth.service";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import { User } from "src/app/model/user.model";

@Injectable({
    providedIn: 'root'
})

export class UserService {
  //PATH_OF_API = 'http://192.168.100.188:9001';
  requestHeader = new HttpHeaders({ 'No-Auth': 'True' });
  
  constructor(private httpclient: HttpClient,
              private userAuthService: UserAuthService) {}
  
  
  public login(loginData) {
      return this.httpclient.post(environment.baseApi + '/authenticate', loginData, {
        headers: this.requestHeader,
      });
  }

  public roleMatch(allowedRoles): boolean {
    let isMatch = false;
    const userRoles: any = this.userAuthService.getRoles();

    if (userRoles != null && userRoles) {
      for (let i = 0; i < userRoles.length; i++) {
        for (let j = 0; j < allowedRoles.length; j++) {
          if (userRoles[i].roleName === allowedRoles[j]) {
            isMatch = true;
            return isMatch;
          } //else {

          //}
        }
      }
      return isMatch;
    }
  }

  saveAllUsers(users: User[]): Observable<User[]> {
    return this.httpclient.post<User[]>(environment.baseApi + '/registerUsers', users);
  }

  getAllUsers(): Observable<User[]> {
    return this.httpclient.get<User[]>(environment.baseApi + '/users');
  }
}