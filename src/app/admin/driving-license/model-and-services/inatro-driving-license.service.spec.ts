import { TestBed } from '@angular/core/testing';

import { InatroDrivingLicenseService } from './inatro-driving-license.service';

describe('InatroDrivingLicenseService', () => {
  let service: InatroDrivingLicenseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InatroDrivingLicenseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
