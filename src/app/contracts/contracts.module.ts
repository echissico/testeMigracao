import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SharedModule } from '../shared/shared.module';
import { ContractsComponent } from './contracts.component';
import { ContractDetailsComponent } from './contract-details/contract-details.component';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';

@NgModule({
  declarations: [ContractsComponent, ContractDetailsComponent],
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    PaginationModule,
    BsDatepickerModule.forRoot(),
  ],
})
export class ContractsModule {}
