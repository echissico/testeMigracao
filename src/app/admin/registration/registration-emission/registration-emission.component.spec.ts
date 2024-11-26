import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationEmissionComponent } from './registration-emission.component';

describe('RegistrationEmissionComponent', () => {
  let component: RegistrationEmissionComponent;
  let fixture: ComponentFixture<RegistrationEmissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RegistrationEmissionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RegistrationEmissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
