import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitizenServicesListComponent } from './citizen-services-list.component';

describe('CitizenServicesListComponent', () => {
  let component: CitizenServicesListComponent;
  let fixture: ComponentFixture<CitizenServicesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitizenServicesListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenServicesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
