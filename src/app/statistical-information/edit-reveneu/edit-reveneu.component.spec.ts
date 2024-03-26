import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditReveneuComponent } from './edit-reveneu.component';

describe('EditReveneuComponent', () => {
  let component: EditReveneuComponent;
  let fixture: ComponentFixture<EditReveneuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditReveneuComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditReveneuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
