import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Scenario15Component } from './scenario15.component';

describe('Scenario15Component', () => {
  let component: Scenario15Component;
  let fixture: ComponentFixture<Scenario15Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Scenario15Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Scenario15Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
