import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrivingLicensePersonDetailComponent } from './driving-license-person-detail.component';

describe('DrivingLicensePersonDetailComponent', () => {
  let component: DrivingLicensePersonDetailComponent;
  let fixture: ComponentFixture<DrivingLicensePersonDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DrivingLicensePersonDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DrivingLicensePersonDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
