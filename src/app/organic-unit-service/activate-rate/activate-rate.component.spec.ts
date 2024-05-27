import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivateRateComponent } from './activate-rate.component';

describe('ActivateRateComponent', () => {
  let component: ActivateRateComponent;
  let fixture: ComponentFixture<ActivateRateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ActivateRateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActivateRateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
