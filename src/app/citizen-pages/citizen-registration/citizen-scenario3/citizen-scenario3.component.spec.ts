import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitizenScenario3Component } from './citizen-scenario3.component';

describe('CitizenScenario3Component', () => {
  let component: CitizenScenario3Component;
  let fixture: ComponentFixture<CitizenScenario3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenScenario3Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenScenario3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
