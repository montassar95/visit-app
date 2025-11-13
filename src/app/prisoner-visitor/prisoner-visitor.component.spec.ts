import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerVisitorComponent } from './prisoner-visitor.component';

describe('PrisonerVisitorComponent', () => {
  let component: PrisonerVisitorComponent;
  let fixture: ComponentFixture<PrisonerVisitorComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerVisitorComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerVisitorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
