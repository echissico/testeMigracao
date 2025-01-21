import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ClientService } from 'src/app/security/client.service';
import { CitizenScenario3Model } from './citizen-scenario3.model';


@Injectable({
    providedIn: 'root'
})
export class CitizenScenario3Service {

    private readonly ResourceUrl = '';
    private readonly url: string;

    constructor(
      private config: ClientService,
      private http: HttpClient
    ) {
        this.url = this.config.url(this.ResourceUrl);
    }

    setScenario3(rate: CitizenScenario3Model){
      sessionStorage.setItem('scenario3', JSON.stringify(rate));
    }

    getScenario3(): CitizenScenario3Model{
      return JSON.parse(sessionStorage.getItem('scenario3'));
    }

    removeScenario3(){
      sessionStorage.removeItem('scenario3');
    }



}
