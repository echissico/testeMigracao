import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListInstitutionalServicesComponent } from './list-institutional-services.component';

describe('ListInstitutionalServicesComponent', () => {
  let component: ListInstitutionalServicesComponent;
  let fixture: ComponentFixture<ListInstitutionalServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListInstitutionalServicesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListInstitutionalServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
