// prisoner-visitor-resolver.service.ts

import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { PrisonerVisitorComponent } from '../prisoner-visitor/prisoner-visitor.component';


@Injectable({
  providedIn: 'root'
})
export class PrisonerVisitorResolver implements Resolve<unknown> {
  constructor(private dialog: MatDialog) {}

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<any> {
    const idPrisoner = route.paramMap.get('idPrisoner');
    const type = route.paramMap.get('type');

    // Open the dialog with your component
    const dialogRef = this.dialog.open(PrisonerVisitorComponent, {
      data: { idPrisoner, type }
      // Add other dialog configurations as needed
    });

    // You might want to return some observable that resolves when the dialog is closed

    return dialogRef.afterClosed();
  }
}
