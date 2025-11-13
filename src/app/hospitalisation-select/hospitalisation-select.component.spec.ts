import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalisationSelectComponent } from './hospitalisation-select.component';

describe('HospitalisationSelectComponent', () => {
  let component: HospitalisationSelectComponent;
  let fixture: ComponentFixture<HospitalisationSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HospitalisationSelectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HospitalisationSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
