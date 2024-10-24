import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { PaymentModel } from './payment.model';
import { RateModel } from '../rates/rate.model';


@Injectable({
    providedIn: 'root'
})
export class PaymentService {

    private readonly ResourceRate = '/licensingws/rate';
    private readonly ResourceUrl = '/licensingws/payments';
    private readonly url: string;

    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.ResourceUrl);
    }


    public getReference(serviceCode: String): Observable<PaymentModel>{
      return this.http.get<PaymentModel>(this.config.url(`${this.ResourceUrl}/generate`));
    }

    public generateReport(paymentModel: PaymentModel): Observable<any> {
      const apiUrl = this.config.url(`${this.ResourceUrl}/payment-report`);

      console.log("Dados a serem enviados:", paymentModel);
      console.log("URL da API:", apiUrl);

      // Realiza a requisição POST com o corpo
      return this.http.post<any>(apiUrl, paymentModel, { responseType: 'blob' as 'json' });
    }


    public findAllRates(): Observable<any> {
      const apiUrl = this.config.url(`${this.ResourceRate}/find-all`);

      return this.http.get<any>(apiUrl);
    }




     public generateReporit(paymentModel: PaymentModel): Observable<any> {
       const apiUrl = this.config.url(`${this.ResourceUrl}/payment-report`);

       const headers = new HttpHeaders({
        'Accept': paymentModel.reportType === 'pdf' ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      console.log("Dados a serem enviados:", paymentModel);
      console.log("URL da API:", apiUrl);

      // Realiza a requisição POST com o corpo
      return this.http.post<any>(apiUrl, paymentModel, {headers, responseType: 'blob' as 'json' });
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

    public paymentByMpesa(payment: PaymentModel): Observable<PaymentModel> {
      console.log(payment, "here");
      return this.http.post<PaymentModel>(this.config.url(
        `${this.ResourceUrl}/payment-by-mpesa`), payment);
    }

    // findEffectives(): Observable<EffetiveModel[]> {
    //     return this.http.get<EffetiveModel[]>(`${this.url}/find-effective`);
    // }

}
