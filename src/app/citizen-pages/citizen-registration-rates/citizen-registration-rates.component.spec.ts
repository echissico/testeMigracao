import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitizenRegistrationRatesComponent } from './citizen-registration-rates.component';

describe('CitizenRegistrationRatesComponent', () => {
  let component: CitizenRegistrationRatesComponent;
  let fixture: ComponentFixture<CitizenRegistrationRatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenRegistrationRatesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenRegistrationRatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
