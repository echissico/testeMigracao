import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { RegistrationLicensePlateModel } from '../../service-mode-registration/registration.model';


@Injectable({
    providedIn: 'root'
})
export class RegistrationLicensePlateService {

    private readonly ResourceUrl = '';
    private readonly url: string;

    constructor(
      private config: ClientService,
      private http: HttpClient
    ) {
        this.url = this.config.url(this.ResourceUrl);
    }

    setRegistrationPlate(rate: RegistrationLicensePlateModel){
      sessionStorage.setItem('licensePlate', JSON.stringify(rate));
    }

    getRegistrationPlate(): RegistrationLicensePlateModel{
      return JSON.parse(sessionStorage.getItem('licensePlate'));
    }

    removeRegistrationPlate(){
      sessionStorage.removeItem('licensePlate');
    }



}
