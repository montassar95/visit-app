import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PrisonerVisitor } from '../model/prisoner-visitor.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { PrisonerVisitorService } from '../service/prisoner-visitor.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-list-verified',
  templateUrl: './list-verified.component.html',
  styleUrls: ['./list-verified.component.scss']
})
export class ListVerifiedComponent implements OnInit {

  verifiedList: PrisonerVisitor[];
  type: number;
  typeLettre: string;
  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
              private prisonerVisitorService: PrisonerVisitorService,
              private dialogRef: MatDialogRef<ListVerifiedComponent> ) {}
  
  ngOnInit() {
    // Access the data here and perform any additional initialization
    const dialogData = this.data as { verifiedList: PrisonerVisitor[], typeLettre: string };
    
    this.typeLettre = dialogData.typeLettre;
    this.verifiedList = dialogData.verifiedList;

    console.log(this.verifiedList.length);
  }

  sendList() {
    this.prisonerVisitorService.saveVerifiedPrisonerVisitor(this.verifiedList, this.typeLettre).subscribe(
      prVisi => {
        Swal.fire({
          position: 'center',
          icon: 'success',
          title: 'تم التسجيل بنجاح',
          showConfirmButton: false,
          timer: 1300
        });
        
        this.dialogRef.close();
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


}
