import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerReceptionComponent } from './prisoner-reception.component';

describe('PrisonerReceptionComponent', () => {
  let component: PrisonerReceptionComponent;
  let fixture: ComponentFixture<PrisonerReceptionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerReceptionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerReceptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
