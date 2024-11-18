import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NgSelectModule } from '@ng-select/ng-select';

import { TendersComponent } from './tenders.component';
import { ViewTenderComponent } from './view-tender/view-tender.component';
import { SharedModule } from '../shared/shared.module';
import { RouterModule } from '@angular/router';
import { TenderDetailsComponent } from './tender-details/tender-details.component';
import { AlertModule } from '../shared/components/alert/alert.module';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { DirectAwardComponent } from './direct-award/direct-award.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';

@NgModule({
  declarations: [
    TendersComponent,
    ViewTenderComponent,
    TenderDetailsComponent,
    DirectAwardComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    RouterModule,
    NgSelectModule,
    AlertModule,
    PaginationModule,
    BsDatepickerModule.forRoot(),
  ],
  exports: [TenderDetailsComponent],
})
export class TendersModule {}
