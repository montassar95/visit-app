import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListVerifiedComponent } from './list-verified.component';

describe('ListVerifiedComponent', () => {
  let component: ListVerifiedComponent;
  let fixture: ComponentFixture<ListVerifiedComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListVerifiedComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListVerifiedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
