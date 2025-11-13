import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerManagementRoomSelectComponent } from './prisoner-management-room-select.component';

describe('PrisonerManagementRoomSelectComponent', () => {
  let component: PrisonerManagementRoomSelectComponent;
  let fixture: ComponentFixture<PrisonerManagementRoomSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerManagementRoomSelectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerManagementRoomSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
