import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerDashboardComponent } from './prisoner-dashboard.component';

describe('PrisonerDashboardComponent', () => {
  let component: PrisonerDashboardComponent;
  let fixture: ComponentFixture<PrisonerDashboardComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerDashboardComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
