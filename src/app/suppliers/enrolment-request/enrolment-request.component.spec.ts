import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnrolmentRequestComponent } from './enrolment-request.component';

describe('EnrolmentRequestComponent', () => {
  let component: EnrolmentRequestComponent;
  let fixture: ComponentFixture<EnrolmentRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EnrolmentRequestComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EnrolmentRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
