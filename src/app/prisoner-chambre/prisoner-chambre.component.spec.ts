import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerChambreComponent } from './prisoner-chambre.component';

describe('PrisonerChambreComponent', () => {
  let component: PrisonerChambreComponent;
  let fixture: ComponentFixture<PrisonerChambreComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerChambreComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerChambreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
