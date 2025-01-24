import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitizenScenario5Component } from './citizen-scenario5.component';

describe('CitizenScenario5Component', () => {
  let component: CitizenScenario5Component;
  let fixture: ComponentFixture<CitizenScenario5Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenScenario5Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenScenario5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
