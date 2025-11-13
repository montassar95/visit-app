import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPrisonersReceptionComponent } from './list-prisoners-reception.component';

describe('ListPrisonersReceptionComponent', () => {
  let component: ListPrisonersReceptionComponent;
  let fixture: ComponentFixture<ListPrisonersReceptionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListPrisonersReceptionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListPrisonersReceptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
