import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPrisonersHospitalisationComponent } from './list-prisoners-hospitalisation.component';

describe('ListPrisonersHospitalisationComponent', () => {
  let component: ListPrisonersHospitalisationComponent;
  let fixture: ComponentFixture<ListPrisonersHospitalisationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListPrisonersHospitalisationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListPrisonersHospitalisationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
