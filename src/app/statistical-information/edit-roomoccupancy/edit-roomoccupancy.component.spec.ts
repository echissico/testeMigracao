import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRoomoccupancyComponent } from './edit-roomoccupancy.component';

describe('EditRoomoccupancyComponent', () => {
  let component: EditRoomoccupancyComponent;
  let fixture: ComponentFixture<EditRoomoccupancyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditRoomoccupancyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditRoomoccupancyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
