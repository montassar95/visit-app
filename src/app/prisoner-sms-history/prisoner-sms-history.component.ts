import { Component, Input, OnInit } from '@angular/core';
import { EventSMS } from '../model/eventSMS.model';
import { PrisonerVisitorService } from '../service/prisoner-visitor.service';

@Component({
  selector: "app-prisoner-sms-history",
  templateUrl: "./prisoner-sms-history.component.html",
  styleUrls: ["./prisoner-sms-history.component.scss"],
})
export class PrisonerSmsHistoryComponent implements OnInit {
  @Input() idPrisoner:string;
  constructor( private prisonerVisitorService: PrisonerVisitorService,) {}

  ngOnInit() {
      this.loadEntrantEvents();
  }

  eventEntrantList: EventSMS[] = [];
  loadEntrantEvents(): void {
    if (!this.idPrisoner) return;

    this.prisonerVisitorService.getEntrantEvents(this.idPrisoner).subscribe({
      next: (data) => {
        this.eventEntrantList = data;
      },
      error: (err) => {
        console.error("Erreur lors de la récupération des entrées", err);
      },
    });
  }
}
