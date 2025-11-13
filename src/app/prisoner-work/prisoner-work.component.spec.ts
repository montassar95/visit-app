import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerWorkComponent } from './prisoner-work.component';

describe('PrisonerWorkComponent', () => {
  let component: PrisonerWorkComponent;
  let fixture: ComponentFixture<PrisonerWorkComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerWorkComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerWorkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
