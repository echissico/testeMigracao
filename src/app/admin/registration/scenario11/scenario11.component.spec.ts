import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Scenario11Component } from './scenario11.component';

describe('Scenario11Component', () => {
  let component: Scenario11Component;
  let fixture: ComponentFixture<Scenario11Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Scenario11Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Scenario11Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
