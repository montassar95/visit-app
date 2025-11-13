import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerHospitalisationComponent } from './prisoner-hospitalisation.component';

describe('PrisonerHospitalisationComponent', () => {
  let component: PrisonerHospitalisationComponent;
  let fixture: ComponentFixture<PrisonerHospitalisationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerHospitalisationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerHospitalisationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
