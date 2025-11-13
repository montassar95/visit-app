import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerSanctionComponent } from './prisoner-sanction.component';

describe('PrisonerSanctionComponent', () => {
  let component: PrisonerSanctionComponent;
  let fixture: ComponentFixture<PrisonerSanctionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerSanctionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerSanctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
