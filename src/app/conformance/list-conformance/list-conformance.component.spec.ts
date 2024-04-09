import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListConformanceComponent } from './list-conformance.component';

describe('ListConformanceComponent', () => {
  let component: ListConformanceComponent;
  let fixture: ComponentFixture<ListConformanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListConformanceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListConformanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
