import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { Scenario4Model } from './scenario4.model';


@Injectable({
    providedIn: 'root'
})
export class Scenario4Service {

    private readonly ResourceUrl = '';
    private readonly url: string;

    constructor(
      private config: ClientService,
      private http: HttpClient
    ) {
        this.url = this.config.url(this.ResourceUrl);
    }

    setScenario4(rate: Scenario4Model){
      sessionStorage.setItem('licensePlate', JSON.stringify(rate));
    }

    getScenario4(): Scenario4Model{
      return JSON.parse(sessionStorage.getItem('licensePlate'));
    }

    removeScenario4(){
      sessionStorage.removeItem('licensePlate');
    }



}
