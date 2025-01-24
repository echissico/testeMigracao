import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CitizenScenario8Component } from './citizen-scenario8.component';


describe('CitizenScenario8Component', () => {
  let component: CitizenScenario8Component;
  let fixture: ComponentFixture<CitizenScenario8Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenScenario8Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenScenario8Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
