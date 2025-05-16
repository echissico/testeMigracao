import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { Scenario12Model } from '../../service-mode-registration/registration.model';


@Injectable({
    providedIn: 'root'
})
export class Scenario12Service {

    private readonly ResourceUrl = '';
    private readonly url: string;

    constructor(
      private config: ClientService,
      private http: HttpClient
    ) {
        this.url = this.config.url(this.ResourceUrl);
    }

    setScenario12(rate: Scenario12Model){
      sessionStorage.setItem('scenario12', JSON.stringify(rate));
    }

    getScenario12(): Scenario12Model{
      return JSON.parse(sessionStorage.getItem('scenario12'));
    }

    removeScenario12(){
      sessionStorage.removeItem('scenario12');
    }



}
