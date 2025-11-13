import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: "app-security-notification-print",
  templateUrl: "./security-notification-print.component.html",
  styleUrls: ["./security-notification-print.component.scss"],
})
export class SecurityNotificationPrintComponent implements OnInit {
  ngOnInit(): void {
    throw new Error("Method not implemented.");
  }

  @Input() prisoner: any; // données du détenu à injecter
  @Input() zone: string;
  @Input() center: string;

  printPage() {
    window.print();
  }
}
