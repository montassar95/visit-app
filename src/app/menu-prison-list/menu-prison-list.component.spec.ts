import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuPrisonListComponent } from './menu-prison-list.component';

describe('MenuPrisonListComponent', () => {
  let component: MenuPrisonListComponent;
  let fixture: ComponentFixture<MenuPrisonListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MenuPrisonListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuPrisonListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
