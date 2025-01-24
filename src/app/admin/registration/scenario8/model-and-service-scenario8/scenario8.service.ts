import { Injectable } from '@angular/core';
import { RegistrationEmissionModel } from '../../scenario6/model-and-service-registration-emission/registrationEmission.model';


@Injectable({
    providedIn: 'root'
})
export class Scenario8Service {

    private readonly url: string;

    constructor(
    ) {
    }

    setScenario8(rate: RegistrationEmissionModel){
      sessionStorage.setItem('scenario8', JSON.stringify(rate));
    }

    getScenario8(): RegistrationEmissionModel{
      return JSON.parse(sessionStorage.getItem('scenario8'));
    }

    removeScenario8(){
      sessionStorage.removeItem('scenario8');
    }



}
