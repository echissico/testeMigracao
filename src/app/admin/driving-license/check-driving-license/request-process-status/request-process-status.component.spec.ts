import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestProcessStatusComponent } from './request-process-status.component';

describe('RequestProcessStatusComponent', () => {
  let component: RequestProcessStatusComponent;
  let fixture: ComponentFixture<RequestProcessStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RequestProcessStatusComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestProcessStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
