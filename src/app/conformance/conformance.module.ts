import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AssignConformanceComponent } from './assign-conformance/assign-conformance.component';
import { ListConformanceEligibleComponent } from './list-conformance-eligible/list-conformance-eligible.component';
import { ListConformancesComponent } from './list-conformances/list-conformances.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConformanceRoutingModule } from './conformance-routing.module';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [
    AssignConformanceComponent,
    ListConformanceEligibleComponent,
    ListConformancesComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ConformanceRoutingModule,
    SharedModule,
  ],
})
export class ConformanceModule {}
