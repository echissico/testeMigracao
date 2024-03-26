import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnterpriseClassificationComponent } from './enterprise-classification.component';

describe('EnterpriseClassificationComponent', () => {
  let component: EnterpriseClassificationComponent;
  let fixture: ComponentFixture<EnterpriseClassificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EnterpriseClassificationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EnterpriseClassificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
