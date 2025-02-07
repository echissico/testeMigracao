import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Scenario10Component } from './scenario10.component';

describe('Scenario10Component', () => {
  let component: Scenario10Component;
  let fixture: ComponentFixture<Scenario10Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Scenario10Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Scenario10Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
