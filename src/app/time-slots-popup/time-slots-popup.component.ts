import { Component, Inject, Input, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-time-slots-popup',
  templateUrl: './time-slots-popup.component.html',
  styleUrls: ['./time-slots-popup.component.scss']
})
export class TimeSlotsPopupComponent implements OnInit {
  
  timeSlots: string[];
  visitCounts: number[];
  dayName: string;

  ngOnInit() {
    // Access the data here and perform any additional initialization
    const dialogData = this.data as { timeSlots: string[]; visitCounts: number[], dayName: string };
    this.timeSlots = dialogData.timeSlots;
    this.visitCounts = dialogData.visitCounts;
    this.dayName = dialogData.dayName;
    
    console.log(this.timeSlots);
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}

  

}
