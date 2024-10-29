import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CertificatePlateNumberComponent } from './certificate-plate-number.component';

describe('CertificatePlateNumberComponent', () => {
  let component: CertificatePlateNumberComponent;
  let fixture: ComponentFixture<CertificatePlateNumberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CertificatePlateNumberComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CertificatePlateNumberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
