import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})

export class UserAuthService {
    constructor() {}

    public setRoles(roles: []) {
        localStorage.setItem('roles', JSON.stringify(roles));
    }

    public getRoles(): [] {
        return JSON.parse(localStorage.getItem('roles'));
    }
    public setToken(jwtToken: string) {
        localStorage.setItem('jwtToken', jwtToken);
    }
    
    public getToken(): string {
        return localStorage.getItem('jwtToken');
    }

    public setPrison(prison) {
        localStorage.setItem('prison', JSON.stringify(prison));
    }

    public getPrison() {
        return JSON.parse(localStorage.getItem('prison'));
    }
    
    public clear() {
        localStorage.clear();
    }
    
    public isLoggedIn() {
        return this.getRoles() && this.getToken();
    }

    public setIdentity(userName, userFirstName, userLastName) {
        localStorage.setItem('userName', userName);
        localStorage.setItem('firstName', userFirstName);
        localStorage.setItem('lastName', userLastName);
    }
}