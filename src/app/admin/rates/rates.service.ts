import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { RateModel, ServiceRateModel } from './rate.model';


@Injectable({
    providedIn: 'root'
})
export class RateService {

    private readonly ResourceUrl = '/paymentws/service-rate';
    private readonly url: string;

    constructor(
      private config: ClientService,
      private http: HttpClient
    ) {
        this.url = this.config.url(this.ResourceUrl);
    }

    getRateServices(unitCode: string): Observable<ServiceRateModel[]> {
      return this.http.get<ServiceRateModel[]>(`${this.url}/find-by-unit-code/${unitCode}`);
    }

    getRateServicesBycode(code: string): Observable<ServiceRateModel> {
      return this.http.get<ServiceRateModel>(`${this.url}/find-by-code/${code}`);
    }

    findEffectives(): Observable<any[]> {
      return this.http.get<any[]>(`${this.url}/find-effective`);
    }

    setRate(rate: ServiceRateModel){
      sessionStorage.setItem('serviceRate', JSON.stringify(rate));
    }

    getRate(): ServiceRateModel{
      return JSON.parse(sessionStorage.getItem('serviceRate'));
    }

    removeRate(){
      sessionStorage.removeItem('serviceRate');
    }


}
