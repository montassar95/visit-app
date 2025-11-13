import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-app-layout',
  templateUrl: './app-layout.component.html',
  styleUrls: ['./app-layout.component.scss']
})
export class AppLayoutComponent implements OnInit {

  isSidebarOpen: boolean = true;
  mainContentMarginRight: number = 0;

  ngOnInit(): void {
      this.onSidebarOpenChange(this.isSidebarOpen);
  }
  onSidebarOpenChange(value: boolean) {
    this.isSidebarOpen = value;
    if(this.isSidebarOpen)
      this.mainContentMarginRight = 300;
    else this.mainContentMarginRight = 0;
  }

}
