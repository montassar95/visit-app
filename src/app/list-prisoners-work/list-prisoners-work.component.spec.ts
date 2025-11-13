import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPrisonersWorkComponent } from './list-prisoners-work.component';

describe('ListPrisonersWorkComponent', () => {
  let component: ListPrisonersWorkComponent;
  let fixture: ComponentFixture<ListPrisonersWorkComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListPrisonersWorkComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListPrisonersWorkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
