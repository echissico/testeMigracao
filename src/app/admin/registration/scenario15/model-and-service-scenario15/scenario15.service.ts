import { Injectable } from '@angular/core';
import { Scenario15Model } from '../../service-mode-registration/registration.model';


@Injectable({
    providedIn: 'root'
})
export class Scenario15Service {

    private readonly url: string;
    constructor(
    ) {  }

    setScenario15(rate: Scenario15Model){
      sessionStorage.setItem('scenario15', JSON.stringify(rate));
    }

    getScenario15(): Scenario15Model{
      return JSON.parse(sessionStorage.getItem('scenario15'));
    }

    removeScenario15(){
      sessionStorage.removeItem('scenario15');
    }



}
