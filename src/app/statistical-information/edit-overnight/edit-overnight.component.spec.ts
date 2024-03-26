import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditOvernightComponent } from './edit-overnight.component';

describe('EditOvernightComponent', () => {
  let component: EditOvernightComponent;
  let fixture: ComponentFixture<EditOvernightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditOvernightComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditOvernightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
