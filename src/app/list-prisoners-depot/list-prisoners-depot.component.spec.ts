import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPrisonersDepotComponent } from './list-prisoners-depot.component';

describe('ListPrisonersDepotComponent', () => {
  let component: ListPrisonersDepotComponent;
  let fixture: ComponentFixture<ListPrisonersDepotComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListPrisonersDepotComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListPrisonersDepotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
