import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { PaymentModel, ServiceRateModel } from './payment.model';


@Injectable({
    providedIn: 'root'
})
export class PaymentService {


    private readonly ResourceUrl = '/payments';
    private readonly url: string;

    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.ResourceUrl);
    }


    getService(): Observable<ServiceRateModel[]>{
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

    paymentMpesa(serviceCode: any): Observable<PaymentModel[]>{

      return null;
    }



    // findEffectives(): Observable<EffetiveModel[]> {
    //     return this.http.get<EffetiveModel[]>(`${this.url}/find-effective`);
    // }

}
