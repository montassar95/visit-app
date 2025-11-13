import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerDepotLettreComponent } from './prisoner-depot-lettre.component';

describe('PrisonerDepotLettreComponent', () => {
  let component: PrisonerDepotLettreComponent;
  let fixture: ComponentFixture<PrisonerDepotLettreComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerDepotLettreComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerDepotLettreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
