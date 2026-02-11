import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAppointmentDrivingLicenseComponent } from './list-appointment-driving-license.component';

describe('ListAppointmentDrivingLicenseComponent', () => {
  let component: ListAppointmentDrivingLicenseComponent;
  let fixture: ComponentFixture<ListAppointmentDrivingLicenseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListAppointmentDrivingLicenseComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListAppointmentDrivingLicenseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
