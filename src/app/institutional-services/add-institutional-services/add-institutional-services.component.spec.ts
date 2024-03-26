import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddInstitutionalServicesComponent } from './add-institutional-services.component';

describe('AddInstitutionalServicesComponent', () => {
  let component: AddInstitutionalServicesComponent;
  let fixture: ComponentFixture<AddInstitutionalServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddInstitutionalServicesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddInstitutionalServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
