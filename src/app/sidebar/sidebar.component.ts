import { Component, Input, OnInit, OnChanges, EventEmitter, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { PrisonerVisitorComponent } from '../prisoner-visitor/prisoner-visitor.component';
import { MatDialog } from '@angular/material/dialog';
import { Overlay } from '@angular/cdk/overlay';

@Component({
  selector: "app-sidebar",
  templateUrl: "./sidebar.component.html",
  styleUrls: ["./sidebar.component.scss"],
})
export class SidebarComponent implements OnInit {
  isSidebarOpen!: FormControl;
  @Output() sidebarOpenChange = new EventEmitter<boolean>();

  constructor(private dialog: MatDialog, private overlay: Overlay) {}

  ngOnInit() {
    this.isSidebarOpen = new FormControl(true);
    // Subscribe to changes in the checkbox value
    this.isSidebarOpen.valueChanges.subscribe((value) => {
      this.sidebarOpenChange.emit(value);
    });
  }

  navigateToVisitorsAssign() {
    const dialogRef = this.dialog.open(PrisonerVisitorComponent, {
      width: "50%", // Adjust the width as needed,
      maxHeight: "100vh",
      scrollStrategy: this.overlay.scrollStrategies.block(), // Enable block scroll strategy
      data: { idPrisoner: null, type: null },
    });
  }
  
  openSettings = false;

  toggleSubMenu(menu: string) {
    if (menu === "settings") this.openSettings = !this.openSettings;
  }
}
