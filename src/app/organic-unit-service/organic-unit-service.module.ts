import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrganicUnitServiceRoutingModule } from './organic-unit-service-routing.module';
import { FormsModule } from '@angular/forms';
import { ParameterizeServiceComponent } from './parameterize-service/parameterize-service.component';
import { ListParameterizeServiceComponent } from './list-parameterize-service/list-parameterize-service.component';


@NgModule({
  declarations: [
    ParameterizeServiceComponent,
    ListParameterizeServiceComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    OrganicUnitServiceRoutingModule
  ]
})
export class OrganicUnitServiceModule { }
