import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SecurityNotificationPrintComponent } from './security-notification-print.component';

describe('SecurityNotificationPrintComponent', () => {
  let component: SecurityNotificationPrintComponent;
  let fixture: ComponentFixture<SecurityNotificationPrintComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SecurityNotificationPrintComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SecurityNotificationPrintComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
