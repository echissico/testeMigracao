import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { RegistrationEmissionModel } from '../../service-mode-registration/registration.model';


@Injectable({
    providedIn: 'root'
})
export class RegistrationEmissionService {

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

    setDriverData(rate: RegistrationEmissionModel){
      sessionStorage.setItem('driver', JSON.stringify(rate));
    }

    getDriverData(): RegistrationEmissionModel{
      return JSON.parse(sessionStorage.getItem('driver'));
    }

    removeDriverData(){
      sessionStorage.removeItem('driver');
    }



}
