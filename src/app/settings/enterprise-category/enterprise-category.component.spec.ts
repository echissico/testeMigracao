import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnterpriseCategoryComponent } from './enterprise-category.component';

describe('EnterpriseCategoryComponent', () => {
  let component: EnterpriseCategoryComponent;
  let fixture: ComponentFixture<EnterpriseCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EnterpriseCategoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EnterpriseCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
