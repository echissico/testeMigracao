import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericLayoutComponent } from './generic-layout.component';

describe('GenericLayoutComponent', () => {
  let component: GenericLayoutComponent;
  let fixture: ComponentFixture<GenericLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GenericLayoutComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenericLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
