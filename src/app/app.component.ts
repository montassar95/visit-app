import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'visit-app';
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
