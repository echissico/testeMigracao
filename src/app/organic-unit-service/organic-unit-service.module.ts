import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrganicUnitServiceRoutingModule } from './organic-unit-service-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ParameterizeServiceComponent } from './parameterize-rate/parameterize-service.component';
import { ListParameterizeServiceComponent } from './list-parameterize-rate/list-parameterize-service.component';
import { ActivateRateComponent } from './activate-rate/activate-rate.component';


@NgModule({
  declarations: [
    ParameterizeServiceComponent,
    ListParameterizeServiceComponent,
    ActivateRateComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    OrganicUnitServiceRoutingModule
  ]
})
export class OrganicUnitServiceModule { }
