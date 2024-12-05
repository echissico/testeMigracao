import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ClientService } from 'src/app/security/client.service';
import { Scenario5Model } from './scenario5.model';


@Injectable({
    providedIn: 'root'
})
export class Scenario5Service {

    private readonly ResourceUrl = '';
    private readonly url: string;

    constructor(
      private config: ClientService,
      private http: HttpClient
    ) {
        this.url = this.config.url(this.ResourceUrl);
    }

    setScenario5(rate: Scenario5Model){
      sessionStorage.setItem('scenario5', JSON.stringify(rate));
    }

    getScenario5(): Scenario5Model{
      return JSON.parse(sessionStorage.getItem('scenario5'));
    }

    removeScenario5(){
      sessionStorage.removeItem('scenario5');
    }



}
