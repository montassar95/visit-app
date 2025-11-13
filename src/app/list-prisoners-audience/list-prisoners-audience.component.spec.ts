import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPrisonersAudienceComponent } from './list-prisoners-audience.component';

describe('ListPrisonersAudienceComponent', () => {
  let component: ListPrisonersAudienceComponent;
  let fixture: ComponentFixture<ListPrisonersAudienceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListPrisonersAudienceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListPrisonersAudienceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
