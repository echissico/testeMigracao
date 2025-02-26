import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitizenPagesReceiptIssuanceComponent } from './citizen-pages-receipt-issuance.component';

describe('CitizenPagesReceiptIssuanceComponent', () => {
  let component: CitizenPagesReceiptIssuanceComponent;
  let fixture: ComponentFixture<CitizenPagesReceiptIssuanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenPagesReceiptIssuanceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenPagesReceiptIssuanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
