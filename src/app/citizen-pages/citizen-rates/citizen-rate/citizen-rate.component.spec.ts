import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitizenRateComponent } from './citizen-rate.component';

describe('RateComponent', () => {
  let component: CitizenRateComponent;
  let fixture: ComponentFixture<CitizenRateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenRateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenRateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
