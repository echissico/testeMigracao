import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEnterpriseStatisticalInformationComponent } from './list-enterprise-statistical-information.component';

describe('ListEnterpriseStatisticalInformationComponent', () => {
  let component: ListEnterpriseStatisticalInformationComponent;
  let fixture: ComponentFixture<ListEnterpriseStatisticalInformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListEnterpriseStatisticalInformationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListEnterpriseStatisticalInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
