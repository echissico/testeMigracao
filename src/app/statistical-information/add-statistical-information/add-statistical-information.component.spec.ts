import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddStatisticalInformationComponent } from './add-statistical-information.component';

describe('AddStatisticalInformationComponent', () => {
  let component: AddStatisticalInformationComponent;
  let fixture: ComponentFixture<AddStatisticalInformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddStatisticalInformationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddStatisticalInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
