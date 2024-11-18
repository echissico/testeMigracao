import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ProvinceModel } from 'src/app/tenders/tender.model';
import { ClientService } from 'src/app/security/client.service';


@Injectable({
    providedIn: 'root'
})
export class TerritoryService {

    private readonly supplierResourceUrl = '/territories';
  
    private readonly url: string;

    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.supplierResourceUrl);
    }
  
    findAllProvinces(): Observable<ProvinceModel[]> {
        return this.http.get<ProvinceModel[]>(`${this.url}/provinces`);
    }

}