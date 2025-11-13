import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DayCardsComponent } from './day-cards.component';

describe('DayCardsComponent', () => {
  let component: DayCardsComponent;
  let fixture: ComponentFixture<DayCardsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DayCardsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DayCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
