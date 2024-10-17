import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationMatriculaComponent } from './registration-matricula.component';

describe('RegistrationMatriculaComponent', () => {
  let component: RegistrationMatriculaComponent;
  let fixture: ComponentFixture<RegistrationMatriculaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RegistrationMatriculaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RegistrationMatriculaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
