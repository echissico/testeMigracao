import { Injectable } from '@angular/core';
import { Scenario9Model } from '../../service-mode-registration/registration.model';


@Injectable({
    providedIn: 'root'
})
export class Scenario9Service {

    private readonly url: string;

    constructor(
    ) {
    }

    setScenario9(rate: Scenario9Model){
      sessionStorage.setItem('scenario9', JSON.stringify(rate));
    }

    getScenario9(): Scenario9Model{
      return JSON.parse(sessionStorage.getItem('scenario9'));
    }

    removeScenario9(){
      sessionStorage.removeItem('scenario9');
    }



}
