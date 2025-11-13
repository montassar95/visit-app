import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrisonerManagementRoomComponent } from './prisoner-management-room.component';

describe('PrisonerManagementRoomComponent', () => {
  let component: PrisonerManagementRoomComponent;
  let fixture: ComponentFixture<PrisonerManagementRoomComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrisonerManagementRoomComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrisonerManagementRoomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
