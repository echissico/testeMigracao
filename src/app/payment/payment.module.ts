import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaymentRoutingModule } from './payment-routing.module';
import { AddPaymentComponent } from './add-payment/add-payment.component';
import { ListPaymentComponent } from './list-payment/list-payment.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AddPaymentComponent,
    ListPaymentComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    PaymentRoutingModule
  ]
})
export class PaymentModule { }
