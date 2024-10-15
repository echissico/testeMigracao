import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SharedModule } from '../shared/shared.module';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { BeneficiaryReportComponent } from './beneficiary-report/beneficiary-report.component';
import { BeneficiaryComponent } from './beneficiary/beneficiary.component';


@NgModule({
  declarations: [BeneficiaryComponent, BeneficiaryReportComponent],
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    PaginationModule,
    BsDatepickerModule.forRoot(),
  ],
})
export class EffectiveModule {}