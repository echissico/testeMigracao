import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitizenRegistrationOwnerComponent } from './citizen-registration-owner.component';

describe('CitizenRegistrationOwnerComponent', () => {
  let component: CitizenRegistrationOwnerComponent;
  let fixture: ComponentFixture<CitizenRegistrationOwnerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenRegistrationOwnerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenRegistrationOwnerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
