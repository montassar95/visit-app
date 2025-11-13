import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPrisonersComponent } from './list-prisoners.component';

describe('ListPrisonersComponent', () => {
  let component: ListPrisonersComponent;
  let fixture: ComponentFixture<ListPrisonersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListPrisonersComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListPrisonersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
