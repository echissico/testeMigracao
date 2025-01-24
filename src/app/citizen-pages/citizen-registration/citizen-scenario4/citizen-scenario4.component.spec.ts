import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitizenScenario4Component } from './citizen-scenario4.component';

describe('CitizenScenario4Component', () => {
  let component: CitizenScenario4Component;
  let fixture: ComponentFixture<CitizenScenario4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenScenario4Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenScenario4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
