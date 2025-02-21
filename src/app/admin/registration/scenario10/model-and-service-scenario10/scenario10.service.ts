import { Injectable } from '@angular/core';
import { RegistrationLicensePlateModel } from '../../scenario1/model-and-service/registrationLicensePlate.model';


@Injectable({
    providedIn: 'root'
})
export class Scenario10Service {

    private readonly url: string;

    constructor(

    ) {
    }

    setScenario10(rate: RegistrationLicensePlateModel){
      sessionStorage.setItem('scenario10', JSON.stringify(rate));
    }

    getScenario10(): RegistrationLicensePlateModel{
      return JSON.parse(sessionStorage.getItem('scenario10'));
    }

    removeScenario10(){
      sessionStorage.removeItem('scenario10');
    }



}
