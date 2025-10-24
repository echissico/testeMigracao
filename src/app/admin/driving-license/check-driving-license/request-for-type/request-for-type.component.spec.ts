import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestForTypeComponent } from './request-for-type.component';

describe('RequestForTypeComponent', () => {
  let component: RequestForTypeComponent;
  let fixture: ComponentFixture<RequestForTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RequestForTypeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestForTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
