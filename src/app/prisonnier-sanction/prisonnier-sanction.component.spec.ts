import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonnierSanctionComponent } from './prisonnier-sanction.component';

describe('PrisonnierSanctionComponent', () => {
  let component: PrisonnierSanctionComponent;
  let fixture: ComponentFixture<PrisonnierSanctionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonnierSanctionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonnierSanctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
