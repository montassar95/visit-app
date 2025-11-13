import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeSlotsPopupComponent } from './time-slots-popup.component';

describe('TimeSlotsPopupComponent', () => {
  let component: TimeSlotsPopupComponent;
  let fixture: ComponentFixture<TimeSlotsPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TimeSlotsPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TimeSlotsPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
