import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CitizenScenario9Component } from './citizen-scenario9.component';


describe('CitizenScenario9Component', () => {
  let component: CitizenScenario9Component;
  let fixture: ComponentFixture<CitizenScenario9Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenScenario9Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenScenario9Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
