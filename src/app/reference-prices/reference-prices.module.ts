import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaginationModule } from 'ngx-bootstrap/pagination';

import { SharedModule } from '../shared/shared.module';
import { ReferencePricesComponent } from './reference-prices.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertModule } from '../shared/components/alert/alert.module';
import { PriceDetailsComponent } from './price-details/price-details.component';
import { RegisterPriceComponent } from './register-price/register-price.component';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
  declarations: [
    ReferencePricesComponent,
    PriceDetailsComponent,
    RegisterPriceComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    AlertModule,
    PaginationModule,
    ReactiveFormsModule,
    NgSelectModule,
  ],
})
export class ReferencePricesModule {}
