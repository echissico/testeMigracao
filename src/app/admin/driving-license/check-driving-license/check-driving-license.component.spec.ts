import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckDrivingLicenseComponent } from './check-driving-license.component';

describe('CheckDrivingLicenseComponent', () => {
  let component: CheckDrivingLicenseComponent;
  let fixture: ComponentFixture<CheckDrivingLicenseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CheckDrivingLicenseComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckDrivingLicenseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
