import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Scenario9Component } from './scenario9.component';

describe('Scenario9Component', () => {
  let component: Scenario9Component;
  let fixture: ComponentFixture<Scenario9Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Scenario9Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Scenario9Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
