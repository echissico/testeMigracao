import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { CitizenRateModel, CitizenServiceRateModel } from './citizen-rate.model';


@Injectable({
    providedIn: 'root'
})
export class CitizenRateService {

    private readonly ResourceUrl = '/paymentws/service-rate';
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

}
