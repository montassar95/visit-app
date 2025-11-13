import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SecurityZoneComponent } from './security-zone.component';

describe('SecurityZoneComponent', () => {
  let component: SecurityZoneComponent;
  let fixture: ComponentFixture<SecurityZoneComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SecurityZoneComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SecurityZoneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
