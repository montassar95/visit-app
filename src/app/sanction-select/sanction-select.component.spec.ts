import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SanctionSelectComponent } from './sanction-select.component';

describe('SanctionSelectComponent', () => {
  let component: SanctionSelectComponent;
  let fixture: ComponentFixture<SanctionSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SanctionSelectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SanctionSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
