import { Injectable } from '@angular/core';
import { RegistrationLicensePlateModel } from '../../scenario1/model-and-service/registrationLicensePlate.model';


@Injectable({
    providedIn: 'root'
})
export class Scenario11Service {

    private readonly url: string;

    constructor(

    ) {
    }

    setScenario11(rate: RegistrationLicensePlateModel){
      sessionStorage.setItem('scenario11', JSON.stringify(rate));
    }

    getScenario11(): RegistrationLicensePlateModel{
      return JSON.parse(sessionStorage.getItem('scenario11'));
    }

    removeScenario11(){
      sessionStorage.removeItem('scenario11');
    }



}
