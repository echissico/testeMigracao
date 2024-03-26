import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AddReportComponent } from './add-report/add-report.component';
import { ReportRoutingModule } from './report.routing';
import { ReveneuReportComponent } from './reveneu-report/reveneu-report.component';
import { GuestsReportComponent } from './guests-report/guests-report.component';
import { EnterpriseOccupancyLevelReportComponent } from './enterprise-occupancy-level-report/enterprise-occupancy-level-report.component';


@NgModule({
  declarations: [
    AddReportComponent,
    ReveneuReportComponent,
    GuestsReportComponent,
    EnterpriseOccupancyLevelReportComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ReportRoutingModule,
    FormsModule
  ]
})
export class ReportModule {


}
