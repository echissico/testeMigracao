import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitizenServicesPageComponent } from './citizen-services-page.component';

describe('CitizenServicesPageComponent', () => {
  let component: CitizenServicesPageComponent;
  let fixture: ComponentFixture<CitizenServicesPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenServicesPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenServicesPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
