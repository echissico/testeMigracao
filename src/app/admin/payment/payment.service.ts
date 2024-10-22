import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { PaymentModel, PaymentRequestModel } from './payment.model';


@Injectable({
    providedIn: 'root'
})
export class PaymentService {


    private readonly ResourceUrl = '/licensingws/payment';
    private readonly url: string;

    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.ResourceUrl);
    }


    public getReference(serviceCode: String): Observable<PaymentModel>{
      return this.http.get<PaymentModel>(this.config.url(`${this.ResourceUrl}/generate`));
    }


    public paymentByMpesa(payment: PaymentRequestModel): Observable<PaymentModel> {
      console.log(payment, "Pagando");
      return this.http.post<PaymentModel>(this.config.url(
        `${this.ResourceUrl}/pay`), payment);
    }

    public reportRecipt(licensePlateReport: any){
      return this.http.post(this.config.url(`${this.ResourceUrl}`) + `s/recipt/transactionReference`, licensePlateReport, {responseType: 'arraybuffer'});
    }


    // findEffectives(): Observable<EffetiveModel[]> {
    //     return this.http.get<EffetiveModel[]>(`${this.url}/find-effective`);
    // }

}
