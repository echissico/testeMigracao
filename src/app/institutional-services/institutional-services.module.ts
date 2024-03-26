import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InstitutionalServicesRoutingModule } from './institutional-services-routing.module';
import { AddInstitutionalServicesComponent } from './add-institutional-services/add-institutional-services.component';
import { ListInstitutionalServicesComponent } from './list-institutional-services/list-institutional-services.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AddInstitutionalServicesComponent,
    ListInstitutionalServicesComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InstitutionalServicesRoutingModule
  ]
})
export class InstitutionalServicesModule { }
