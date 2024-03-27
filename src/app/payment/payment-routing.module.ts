import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddPaymentComponent } from './add-payment/add-payment.component';
import { ListPaymentComponent } from './list-payment/list-payment.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'add-payment',
        component: AddPaymentComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'list-payment',
        component: ListPaymentComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentRoutingModule { }
