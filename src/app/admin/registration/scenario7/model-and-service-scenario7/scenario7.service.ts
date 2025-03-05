import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { RegistrationEmissionModel } from '../../scenario6/model-and-service-registration-emission/registrationEmission.model';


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


    public findDriverData(licenseNumber: string, validateExpiration: boolean): Observable<RegistrationEmissionModel> {
      return this.http.get<RegistrationEmissionModel>(this.config.
        url(`${this.ResourceUrl}/driver/find-by-license-number/${licenseNumber}/validateExpiration/${validateExpiration}`));
    }


    public findDriverDataFirstIssuance(licenseNumber: string): Observable<RegistrationEmissionModel> {
      return this.http.get<RegistrationEmissionModel>(this.config.
        url(`${this.ResourceUrl}/driver/find-by-license-number/${licenseNumber}`));
    }


    setScenario7(rate: RegistrationEmissionModel){
      sessionStorage.setItem('scenario7', JSON.stringify(rate));
    }

    getScenario7(): RegistrationEmissionModel{
      return JSON.parse(sessionStorage.getItem('scenario7'));
    }

    removeScenario7(){
      sessionStorage.removeItem('scenario7');
    }



}
