import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CitizenScenario7Component } from './citizen-scenario7.component';


describe('CitizenScenario7Component', () => {
  let component: CitizenScenario7Component;
  let fixture: ComponentFixture<CitizenScenario7Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenScenario7Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenScenario7Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
