import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerSmsHistoryComponent } from './prisoner-sms-history.component';

describe('PrisonerSmsHistoryComponent', () => {
  let component: PrisonerSmsHistoryComponent;
  let fixture: ComponentFixture<PrisonerSmsHistoryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerSmsHistoryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerSmsHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
