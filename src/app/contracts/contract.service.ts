import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ClientService } from '../security/client.service';
import { ContractModel, ContractFilter, ContractPage } from './contract.model';

@Injectable({
    providedIn: 'root'
})
export class ContractService {

    private readonly contractResourceUrl = '/contracts';
    private readonly url: string;

    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.contractResourceUrl);
    }
  
    findAllContracts(): Observable<ContractModel[]> {
        return this.http.get<ContractModel[]>(this.url);
    }

    findContracts(filter: ContractFilter): Observable<ContractPage> {
        return this.http.get<ContractPage>(`${this.url}/filter`, {params: <any> filter});
    }

    findEffectives(): Observable<any[]> {
        return this.http.get<any[]>(`${this.url}/find-effective`);
    }

}