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
      if(delegation == "SOFALA"){
        let rate = [
          {
            "id":1,
            "description": "Atribuição da Matrícula",
            "amount":"--",
            "rateType":"form1",
            "select":""
          },
          {
            "id":2,
            "description": "Taxa de Matrícula Industrial ",
            "amount":"1050.00",
            "rateType":"form1",
            "select":""
          },
          {
            "id":3,
            "description": "Multa de Pesado (PB > 3500 Kg)",
            "amount":"140.00",
            "rateType":"form2",
            "select":""
          },
          {
            "id":4,
            "description": "Multa de Ligeiro (PB <= 3500 Kg)",
            "amount":"270.00",
            "rateType":"form2",
            "select":""
          },
          {
            "id":5,
            "description": "Teste Prático (C,CE)",
            "amount":"3000.00",
            "rateType":"form2",
            "select":""
          }
        ]
        return of(rate);
      }else{
        return of([]);
      }

      return this.http.get<any[]>(`${this.url}/find-effective/${delegation}`);

      return null;


    }

    getCategoryMatr(): Observable<any[]>{
      let categ = [
       {
        "description":"Automóvel Pesados Misto (PB > 3500 kg/> 9 lugares)",
        "code":"APM",
        "rate":[
          {
            "descriptionRate":"Taxa de Matricula Automóvel Pesado de Passageiro",
            "amount":"3900",
          },
          {
            "descriptionRate":"Aprovação de modelo",
            "amount":"6680",
          },
          {
            "descriptionRate":"Emissao do Livrete",
            "amount":"1850",
          }
        ]
       },
       {
        "description":"Motociclo (Cilindrada > 50 cm3)",
        "code":"M",
        "rate":[
          {
            "descriptionRate":"Taxa de Matricula Motociclo",
            "amount":"1020",
          },
          {
            "descriptionRate":"Aprovação de modelo",
            "amount":"6680",
          },
          {
            "descriptionRate":"Emissao do Livrete",
            "amount":"1850",
          }
        ]

       }
      ]

      return of(categ);
    }

    // findEffectives(): Observable<EffetiveModel[]> {
    //     return this.http.get<EffetiveModel[]>(`${this.url}/find-effective`);
    // }

}
