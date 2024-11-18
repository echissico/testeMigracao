import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ClientService } from '../security/client.service';
import { EffetiveModel } from './effective.model';

@Injectable({
    providedIn: 'root'
})
export class EffectiveService {

    private readonly effectiveResourceUrl = '/effective';
    private readonly url: string;

    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.effectiveResourceUrl);
    }
  
    findAllEffectives(): Observable<EffetiveModel[]> {
        return this.http.get<EffetiveModel[]>(`${this.url}/all-effective`);
    }

    findEffectives(): Observable<EffetiveModel[]> {
        return this.http.get<EffetiveModel[]>(`${this.url}/find-effective`);
    }

}