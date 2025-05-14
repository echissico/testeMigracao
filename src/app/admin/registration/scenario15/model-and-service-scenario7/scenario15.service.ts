import { Injectable } from '@angular/core';
import { RegistrationLicensePlateModel } from '../../scenario1/model-and-service/registrationLicensePlate.model';
import { RegistrationEmissionModel } from '../../scenario6/model-and-service-registration-emission/registrationEmission.model';
import { Scenario15Model } from './scenario15.model';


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
