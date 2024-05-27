import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParameterizeServiceComponent } from './parameterize-service.component';

describe('ParameterizeServiceComponent', () => {
  let component: ParameterizeServiceComponent;
  let fixture: ComponentFixture<ParameterizeServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ParameterizeServiceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParameterizeServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
