import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPrisonersManagementRoomComponent } from './list-prisoners-management-room.component';

describe('ListPrisonersManagementRoomComponent', () => {
  let component: ListPrisonersManagementRoomComponent;
  let fixture: ComponentFixture<ListPrisonersManagementRoomComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListPrisonersManagementRoomComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListPrisonersManagementRoomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
