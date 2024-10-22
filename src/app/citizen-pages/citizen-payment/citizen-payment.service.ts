import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { CitizenPaymentModel } from './citizen-payment.model';


@Injectable({
    providedIn: 'root'
})
export class CitizenPaymentService {


    private readonly ResourceUrl = '/licensingws/payments';
    private readonly url: string;

    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.ResourceUrl);
    }


    public getReference(serviceCode: String): Observable<CitizenPaymentModel>{
      return this.http.get<CitizenPaymentModel>(this.config.url(`${this.ResourceUrl}/generate`));
    }



    getService(): Observable<any[]>{
      let categ = [
       {
        "description":"Automóvel Pesados Misto (PB > 3500 kg/> 9 lugares)",
        "code":"APM",
        "rate":[
          {
            "descriptionRate":"Taxa de Matricula Automóvel Pesado de Passageiro",
            "amount":3900,
          },
          {
            "descriptionRate":"Aprovação de modelo",
            "amount":6680,
          },
          {
            "descriptionRate":"Emissao do Livrete",
            "amount":1850,
          }
        ]
       }

      ]

      return of(categ);
    }

    public paymentByMpesa(payment: CitizenPaymentModel): Observable<CitizenPaymentModel> {
      console.log(payment, "here");
      return this.http.post<CitizenPaymentModel>(this.config.url(
        `${this.ResourceUrl}/payment-by-mpesa`), payment);
    }

    // findEffectives(): Observable<EffetiveModel[]> {
    //     return this.http.get<EffetiveModel[]>(`${this.url}/find-effective`);
    // }

}
