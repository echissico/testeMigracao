import { Router } from '@angular/router';
import { ConfigService } from './../core/config.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { CodeDescriptionModel } from '../shared/models/shared.model';
import { PaymentModel } from './payment.model';

@Injectable({
  providedIn: 'root',
})
export class PaymentService {
    private readonly paymentResourceUrl = '/payment';
    private  url: string;

  constructor(
    private config: ConfigService,
    private http: HttpClient,
    private router: Router
  ) {
    this.url = this.config.getUrl(this.paymentResourceUrl);
  }

  

  getAllPayment(): Observable<PaymentModel[]> {
    return this.http.get<PaymentModel[]>(`${this.url}`);
  }


  paymentMpesa(payment: PaymentModel): Observable<PaymentModel> {
    return this.http.post<PaymentModel>(`${this.url}/paymentOrderMpesa`, payment);
  }


 
}
