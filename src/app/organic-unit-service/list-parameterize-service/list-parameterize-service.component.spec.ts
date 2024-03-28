import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListParameterizeServiceComponent } from './list-parameterize-service.component';

describe('ListParameterizeServiceComponent', () => {
  let component: ListParameterizeServiceComponent;
  let fixture: ComponentFixture<ListParameterizeServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListParameterizeServiceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListParameterizeServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
