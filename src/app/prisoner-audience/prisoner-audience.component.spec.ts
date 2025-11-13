import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerAudienceComponent } from './prisoner-audience.component';

describe('PrisonerAudienceComponent', () => {
  let component: PrisonerAudienceComponent;
  let fixture: ComponentFixture<PrisonerAudienceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerAudienceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerAudienceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
