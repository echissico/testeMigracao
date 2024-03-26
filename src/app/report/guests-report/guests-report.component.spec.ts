import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestsReportComponent } from './guests-report.component';

describe('GuestsReportComponent', () => {
  let component: GuestsReportComponent;
  let fixture: ComponentFixture<GuestsReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GuestsReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GuestsReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
