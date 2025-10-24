import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestCategoryPDPComponent } from './request-category-pdp.component';

describe('RequestCategoryPDPComponent', () => {
  let component: RequestCategoryPDPComponent;
  let fixture: ComponentFixture<RequestCategoryPDPComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RequestCategoryPDPComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestCategoryPDPComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
