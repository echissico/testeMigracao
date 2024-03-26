import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreRegisterTouristLicensingComponent } from './pre-register-tourist-licensing.component';

describe('PreRegisterTouristLicensingComponent', () => {
  let component: PreRegisterTouristLicensingComponent;
  let fixture: ComponentFixture<PreRegisterTouristLicensingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreRegisterTouristLicensingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreRegisterTouristLicensingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
