import { Injectable } from '@angular/core';
import { CitizenRegistrationEmissionModel } from '../../citizen-scenario6/citizen-model-and-service-registration-emission/citizen-registrationEmission.model';


@Injectable({
    providedIn: 'root'
})
export class Scenario9Service {

    private readonly url: string;

    constructor(
    ) {
    }

    setScenario9(rate: CitizenRegistrationEmissionModel){
      sessionStorage.setItem('scenario9', JSON.stringify(rate));
    }

    getScenario9(): CitizenRegistrationEmissionModel{
      return JSON.parse(sessionStorage.getItem('scenario9'));
    }

    removeScenario9(){
      sessionStorage.removeItem('scenario9');
    }



}
