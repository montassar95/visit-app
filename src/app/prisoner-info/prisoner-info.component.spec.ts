import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerInfoComponent } from './prisoner-info.component';

describe('PrisonerInfoComponent', () => {
  let component: PrisonerInfoComponent;
  let fixture: ComponentFixture<PrisonerInfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerInfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
