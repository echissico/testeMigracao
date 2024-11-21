import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CitizenRegistrationEmissionComponent } from './citizen-registration-emission.component';


describe('CitizenRegistrationEmissionComponent', () => {
  let component: CitizenRegistrationEmissionComponent;
  let fixture: ComponentFixture<CitizenRegistrationEmissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenRegistrationEmissionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenRegistrationEmissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
