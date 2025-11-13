import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DepotSelectComponent } from './depot-select.component';

describe('DepotSelectComponent', () => {
  let component: DepotSelectComponent;
  let fixture: ComponentFixture<DepotSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DepotSelectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DepotSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
