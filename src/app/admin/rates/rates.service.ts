import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';


@Injectable({
    providedIn: 'root'
})
export class RateService {

    private readonly ResourceUrl = '/rates';
    private readonly url: string;

    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.ResourceUrl);
    }

    getRateServices(delegation: string): Observable<any[]> {
      if(delegation=="SOFALA"){
        let rate = [
          {
            "id":1,
            "description": "Emissao carta",
            "amount":"1000.00",
            "rateType":"form1",
            "select":""
          },
          {
            "id":2,
            "description": "renovacao",
            "amount":"1000.00",
            "rateType":"form2",
            "select":""
          },
          {
            "id":3,
            "description": "Exames",
            "amount":"1000.00",
            "rateType":"form2",
            "select":""
          }
        ]
        return of(rate);
      }

      return null;


    }

    // findEffectives(): Observable<EffetiveModel[]> {
    //     return this.http.get<EffetiveModel[]>(`${this.url}/find-effective`);
    // }

}
