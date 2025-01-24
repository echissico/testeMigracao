import { Injectable } from '@angular/core';
import { RegistrationEmissionModel, Scenario9Model } from '../../scenario6/model-and-service-registration-emission/registrationEmission.model';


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
