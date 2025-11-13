import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TunisiaMapComponent } from './tunisia-map.component';

describe('TunisiaMapComponent', () => {
  let component: TunisiaMapComponent;
  let fixture: ComponentFixture<TunisiaMapComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TunisiaMapComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TunisiaMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
