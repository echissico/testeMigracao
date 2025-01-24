import { Injectable } from '@angular/core';
import { CitizenRegistrationEmissionModel } from '../../citizen-scenario6/citizen-model-and-service-registration-emission/citizen-registrationEmission.model';


@Injectable({
    providedIn: 'root'
})
export class CitizenScenario8Service {

    private readonly url: string;

    constructor(
    ) {
    }

    setScenario8(rate: CitizenRegistrationEmissionModel){
      sessionStorage.setItem('scenario8', JSON.stringify(rate));
    }

    getScenario8(): CitizenRegistrationEmissionModel{
      return JSON.parse(sessionStorage.getItem('scenario8'));
    }

    removeScenario8(){
      sessionStorage.removeItem('scenario8');
    }



}
