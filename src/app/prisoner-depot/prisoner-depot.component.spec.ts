import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerDepotComponent } from './prisoner-depot.component';

describe('PrisonerDepotComponent', () => {
  let component: PrisonerDepotComponent;
  let fixture: ComponentFixture<PrisonerDepotComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerDepotComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerDepotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
