import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnterpriseOccupancyLevelReportComponent } from './enterprise-occupancy-level-report.component';

describe('EnterpriseOccupancyLevelReportComponent', () => {
  let component: EnterpriseOccupancyLevelReportComponent;
  let fixture: ComponentFixture<EnterpriseOccupancyLevelReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EnterpriseOccupancyLevelReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EnterpriseOccupancyLevelReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
