import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AudienceSelectComponent } from './audience-select.component';

describe('AudienceSelectComponent', () => {
  let component: AudienceSelectComponent;
  let fixture: ComponentFixture<AudienceSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AudienceSelectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AudienceSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
