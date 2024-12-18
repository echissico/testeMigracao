import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Scenario8Component } from './scenario8.component';

describe('Scenario8Component', () => {
  let component: Scenario8Component;
  let fixture: ComponentFixture<Scenario8Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Scenario8Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Scenario8Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
