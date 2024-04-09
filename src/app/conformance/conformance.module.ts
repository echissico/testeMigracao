import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AssignConformanceComponent } from './assign-conformance/assign-conformance.component';
import { FormsModule } from '@angular/forms';
import { ConformanceRoutingModule } from './conformance-routing.module';
import { SharedModule } from '../shared/shared.module';
import { ListConformanceComponent } from './list-conformance/list-conformance.component';

@NgModule({
  declarations: [
    AssignConformanceComponent,
    ListConformanceComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ConformanceRoutingModule,
    SharedModule,
  ],
})
export class ConformanceModule {}
