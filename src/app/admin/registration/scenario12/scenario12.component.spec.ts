import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Scenario12Component } from './scenario12.component';

describe('Scenario12Component', () => {
  let component: Scenario12Component;
  let fixture: ComponentFixture<Scenario12Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Scenario12Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Scenario12Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
