import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddReportComponent } from './add-report/add-report.component';
import { EnterpriseOccupancyLevelReportComponent } from './enterprise-occupancy-level-report/enterprise-occupancy-level-report.component';
import { GuestsReportComponent } from './guests-report/guests-report.component';
import { ReveneuReportComponent } from './reveneu-report/reveneu-report.component';



const routes: Routes = [
    {
    path: '',
        children: [{
            path: 'generate-report',
            component: AddReportComponent
        }]
    },
    {
        path: '',
        children: [
          {
            path: 'enterprise-occupancy-level-report',
            component: EnterpriseOccupancyLevelReportComponent,
          },
        ],
    },

    {
        path: '',
        children: [
          {
            path: 'guest-report',
            component: GuestsReportComponent,
          },
        ],
    },

    {
        path: '',
        children: [
          {
            path: 'reveneu-report',
            component: ReveneuReportComponent,
          },
        ],
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportRoutingModule { }
