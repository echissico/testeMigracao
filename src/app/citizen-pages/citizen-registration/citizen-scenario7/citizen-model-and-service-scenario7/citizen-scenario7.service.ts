import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { CitizenRegistrationEmissionModel } from '../../citizen-scenario6/citizen-model-and-service-registration-emission/citizen-registrationEmission.model';


@Injectable({
    providedIn: 'root'
})
export class Scenario7Service {

    private readonly ResourceUrl = '/licensingws/moztiz';
    private readonly url: string;

    constructor(
      private config: ClientService,
      private http: HttpClient
    ) {
        this.url = this.config.url(this.ResourceUrl);
    }


    public findDriverData(licenseNumber: string, validateExpiration: boolean): Observable<CitizenRegistrationEmissionModel> {
      return this.http.get<CitizenRegistrationEmissionModel>(this.config.
        url(`${this.ResourceUrl}/driver/find-by-license-number/${licenseNumber}/validateExpiration/${validateExpiration}`));
    }

    public findDriverDataFirstIssuance(licenseNumber: string): Observable<CitizenRegistrationEmissionModel> {
      return this.http.get<CitizenRegistrationEmissionModel>(this.config.
        url(`${this.ResourceUrl}/driver/find-by-license-number/${licenseNumber}`));
    }



    setScenario7(rate: CitizenRegistrationEmissionModel){
      sessionStorage.setItem('scenario7', JSON.stringify(rate));
    }

    getScenario7(): CitizenRegistrationEmissionModel{
      return JSON.parse(sessionStorage.getItem('scenario7'));
    }

    removeScenario7(){
      sessionStorage.removeItem('scenario7');
    }



}
