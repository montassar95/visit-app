import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { TotalByDay } from '../model/total-by-day.model';
import { PrisonerVisitorService } from '../service/prisoner-visitor.service';
import { Prison } from '../model/prison.model';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatDialog } from '@angular/material/dialog';
import { TimeSlotsPopupComponent } from '../time-slots-popup/time-slots-popup.component';
import { Overlay } from '@angular/cdk/overlay';

@Component({
  selector: 'app-day-cards',
  templateUrl: './day-cards.component.html',
  styleUrls: ['./day-cards.component.scss']
})
export class DayCardsComponent implements OnInit, OnChanges, OnDestroy {
  days: TotalByDay[];
  @Input() prison: Prison;
  @Input() disabledButton: boolean;
  cardColors = ['#008FFB', '#0FC184', '#F0A920', '#FF4560', '#775DD0'];

  timeSlots: string[] = [
    '09:00', '09:20', '09:40', '10:00', '10:20', '10:40',
    '11:00', '11:20', '11:40', '12:00', '12:20', '12:40', '13:40', '14:00', '14:20', '14:40',
    '15:00', '15:20', '15:40'
  ];
  // Additional variable to store the changed value of 'prison'
  private changedPrison: Prison;

  private destroy$ = new Subject<void>();

  constructor(private prisonerVisitorService: PrisonerVisitorService,
              private dialog: MatDialog,
              private overlay: Overlay) { }

  ngOnInit() {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.prison && changes.prison.currentValue) {
      // Log the changes
      console.log('Prison input changed:', changes.prison.currentValue);

      // Store the changed value in another variable
      this.changedPrison = changes.prison.currentValue;

      // Fetch data based on the changed value
      this.prisonerVisitorService.getTotalByDays(this.changedPrison)
        .pipe(takeUntil(this.destroy$))
        .subscribe(totalDays => {
          this.days = totalDays;
        })
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  openTimeSlotsPopup(timeSlots: string[], visitCounts: number[], dayName: string) {

   
    const dialogRef = this.dialog.open(TimeSlotsPopupComponent, {
      maxHeight: '100vh',
      scrollStrategy: this.overlay.scrollStrategies.block(), // Enable block scroll strategy
      data: { timeSlots, visitCounts, dayName},
    });
  
    dialogRef.afterClosed().subscribe((result) => {
      // Handle any actions after the pop-up is closed
    });
  }
}
