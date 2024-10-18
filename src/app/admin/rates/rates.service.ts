import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { RateModel } from './rate.model';


@Injectable({
    providedIn: 'root'
})
export class RateService {

    private readonly ResourceUrl = '/licensingws/service-rate';
    private readonly url: string;

    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.ResourceUrl);
    }

    getRateServices(unitCode: string): Observable<RateModel[]> {
      return this.http.get<RateModel[]>(`${this.url}`);
    }

    findEffectives(): Observable<any[]> {
      return this.http.get<any[]>(`${this.url}/find-effective`);
    }

}
