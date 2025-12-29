import { Injectable } from '@angular/core';
import { Scenario14Model } from '../../service-mode-registration/registration.model';


@Injectable({
    providedIn: 'root'
})
export class Scenario14Service {

    private readonly url: string;
    constructor(
    ) {  }

    setScenario14(rate: Scenario14Model){
      sessionStorage.setItem('scenario14', JSON.stringify(rate));
    }

    getScenario14(): Scenario14Model{
      return JSON.parse(sessionStorage.getItem('scenario14'));
    }

    removeScenario14(){
      sessionStorage.removeItem('scenario14');
    }



}
