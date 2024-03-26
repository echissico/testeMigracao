import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { JwBootstrapSwitchNg2Module } from 'jw-bootstrap-switch-ng2';
// import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
// import { TagInputModule } from 'ngx-chips';

import { StatisticalInformationRoutes } from './statistical-information.routing';
import { RegisterRevenueComponent } from './register-revenue/register-revenue.component';
import { RegisterGeneralInformationComponent } from './register-general-information/register-general-information.component';
import { ListRevenueComponent } from './list-revenue/list-revenue.component';
import { ListGeneralInformationComponent } from './list-general-information/list-general-information.component';
import { EditReveneuComponent } from './edit-reveneu/edit-reveneu.component';
import { EditRoomoccupancyComponent } from './edit-roomoccupancy/edit-roomoccupancy.component';
import { EditGuestComponent } from './edit-guest/edit-guest.component';
import { EditOvernightComponent } from './edit-overnight/edit-overnight.component';
import { ListEnterpriseStatisticalInformationComponent } from './list-enterprise-statistical-information/list-enterprise-statistical-information.component';
import { AddStatisticalInformationComponent } from './add-statistical-information/add-statistical-information.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(StatisticalInformationRoutes),
    ReactiveFormsModule,
    FormsModule,
  ],
  declarations: [
    RegisterRevenueComponent,
    RegisterGeneralInformationComponent,
    ListRevenueComponent,
    ListGeneralInformationComponent,
    EditReveneuComponent,
    EditRoomoccupancyComponent,
    EditGuestComponent,
    EditOvernightComponent,
    ListEnterpriseStatisticalInformationComponent,
    AddStatisticalInformationComponent,
  ],
})
export class StatisticalInformationModule {}
