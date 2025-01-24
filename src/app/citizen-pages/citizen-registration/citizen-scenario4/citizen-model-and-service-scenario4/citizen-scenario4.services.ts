import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { CitizenScenario4Model } from './citizen-scenario4.model';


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

    setScenario4(rate: CitizenScenario4Model){
      sessionStorage.setItem('scenario4', JSON.stringify(rate));
    }

    getScenario4(): CitizenScenario4Model{
      return JSON.parse(sessionStorage.getItem('scenario4'));
    }

    removeScenario4(){
      sessionStorage.removeItem('scenario4');
    }



}
