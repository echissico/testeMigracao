import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Scenario14Component } from './scenario14.component';

describe('Scenario14Component', () => {
  let component: Scenario14Component;
  let fixture: ComponentFixture<Scenario14Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Scenario14Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Scenario14Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
