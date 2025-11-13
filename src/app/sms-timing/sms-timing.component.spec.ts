import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SmsTimingComponent } from './sms-timing.component';

describe('SmsTimingComponent', () => {
  let component: SmsTimingComponent;
  let fixture: ComponentFixture<SmsTimingComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SmsTimingComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SmsTimingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
