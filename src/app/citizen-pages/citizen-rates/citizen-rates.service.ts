import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { CitizenRateModel, CitizenServiceRateModel } from './citizen-rate.model';
import { RateModel } from 'src/app/admin/rates/rate.model';


@Injectable({
    providedIn: 'root'
})
export class CitizenRateService {

    private readonly ResourceUrl = '/licensingws/service-rate';
    private readonly url: string;

    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.ResourceUrl);
    }

    getRateServices(unitCode: string): Observable<CitizenRateModel[]> {
      return this.http.get<CitizenRateModel[]>(`${this.url}/find-by-unit-code/${unitCode}`);
    }

    findEffectives(): Observable<any[]> {
      return this.http.get<any[]>(`${this.url}/find-effective`);
    }

    setRate(rate: CitizenServiceRateModel){
      sessionStorage.setItem('serviceRate', JSON.stringify(rate));
    }

    getRate(): CitizenServiceRateModel{
      return JSON.parse(sessionStorage.getItem('serviceRate'));
    }

    removeRate(){
      sessionStorage.removeItem('serviceRate');
    }


    // getRateServices(delegation: string): Observable<any[]> {
    //     let rate = [
    //       {
    //         "id":1,
    //         "description": "Atribuição da Matrícula",
    //         "amount":"--",
    //         "rateType":"form1",
    //         "select":""
    //       },
    //       {
    //         "id":2,
    //         "description": "Taxa de Matrícula Industrial ",
    //         "amount":"1050.00",
    //         "rateType":"form1",
    //         "select":""
    //       },
    //       {
    //         "id":3,
    //         "description": "Multa de Pesado (PB > 3500 Kg)",
    //         "amount":"140.00",
    //         "rateType":"form2",
    //         "select":""
    //       },
    //       {
    //         "id":4,
    //         "description": "Multa de Ligeiro (PB <= 3500 Kg)",
    //         "amount":"270.00",
    //         "rateType":"form2",
    //         "select":""
    //       },
    //       {
    //         "id":5,
    //         "description": "Teste Prático (C,CE)",
    //         "amount":"3000.00",
    //         "rateType":"form2",
    //         "select":""
    //       }
    //     ]
    //     return of(rate);
    // }


}
