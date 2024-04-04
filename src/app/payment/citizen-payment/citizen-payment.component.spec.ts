import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitizenPaymentComponent } from './citizen-payment.component';

describe('CitizenPaymentComponent', () => {
  let component: CitizenPaymentComponent;
  let fixture: ComponentFixture<CitizenPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenPaymentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CitizenPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
