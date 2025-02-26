import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssociateServiceComponent } from './associate-service.component';

describe('AssociateServiceComponent', () => {
  let component: AssociateServiceComponent;
  let fixture: ComponentFixture<AssociateServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssociateServiceComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssociateServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
