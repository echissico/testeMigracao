import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { CarModel,  DetailedDriverModel, DriverModel, DrivingLicenseRecord } from './commin.model';

@Injectable({
  providedIn: 'root'
})
export class RegistrationOwnerService {

  private readonly moztiztUrl = '/licensingws/moztiz';
  private url;

  constructor(
    private http: HttpClient,
    private config: ClientService,
  ) { }

  public getCarByNumberPlate(numberPlate: string): Observable<DrivingLicenseRecord> {
    this.url = this.config.url(`${this.moztiztUrl}/car/find-by-number-plate/${numberPlate}`);
    return this.http.get<DrivingLicenseRecord>(this.url);
  }

  //use it without authentication
  public getDriverByLicenseNumber(licenseNumber: string): Observable<DriverModel> {
    this.url = this.config.url(`${this.moztiztUrl}/driver/find-by-license-number/${licenseNumber}`);
    return this.http.get<DriverModel>(this.url);
  }

  public getDetailedDriverModelByLicenseNumber(licenseNumber: string): Observable<DetailedDriverModel> {
    this.url = this.config.url(`${this.moztiztUrl}/driver/find-by-license-number/${licenseNumber}`);
    return this.http.get<DetailedDriverModel>(this.url);
  }


  setRegistrationOwner(rate: CarModel){
    sessionStorage.setItem('registrationOwner', JSON.stringify(rate));
  }

  getRegistrationOwner(): CarModel{
    return JSON.parse(sessionStorage.getItem('registrationOwner'));
  }

  removeRegistrationOwner(){
    sessionStorage.removeItem('registrationOwner');
  }

}
