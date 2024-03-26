import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListSettingsComponent } from './list-settings/list-settings.component';
import { AddSettingsComponent } from './add-settings/add-settings.component';
import { RouterModule } from '@angular/router';
import { SettingsRoutes } from './settings.routing';
import { EnterpriseClassificationComponent } from './enterprise-classification/enterprise-classification.component';
import { EnterpriseCategoryComponent } from './enterprise-category/enterprise-category.component';
import { RoomTypeComponent } from './room-type/room-type.component';
import { ServiceTypeComponent } from './service-type/service-type.component';
import { CareerComponent } from './career/career.component';



@NgModule({
  declarations: [
    ListSettingsComponent,
    AddSettingsComponent,
    EnterpriseClassificationComponent,
    EnterpriseCategoryComponent,
    RoomTypeComponent,
    ServiceTypeComponent,
    CareerComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(SettingsRoutes)
  ]
})
export class SettingsModule { }
