import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FingerprintEnrollmentComponent } from './fingerprint-enrollment.component';

describe('FingerprintEnrollmentComponent', () => {
  let component: FingerprintEnrollmentComponent;
  let fixture: ComponentFixture<FingerprintEnrollmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FingerprintEnrollmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FingerprintEnrollmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
