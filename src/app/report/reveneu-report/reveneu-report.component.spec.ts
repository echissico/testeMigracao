import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReveneuReportComponent } from './reveneu-report.component';

describe('ReveneuReportComponent', () => {
  let component: ReveneuReportComponent;
  let fixture: ComponentFixture<ReveneuReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReveneuReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReveneuReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
