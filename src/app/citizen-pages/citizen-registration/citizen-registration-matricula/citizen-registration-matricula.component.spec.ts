import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitizenRegistrationMatriculaComponent } from './citizen-registration-matricula.component';

describe('CitizenRegistrationMatriculaComponent', () => {
  let component: CitizenRegistrationMatriculaComponent;
  let fixture: ComponentFixture<CitizenRegistrationMatriculaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenRegistrationMatriculaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenRegistrationMatriculaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
