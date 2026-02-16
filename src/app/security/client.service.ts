import { Injectable, isDevMode } from '@angular/core';
import { environment } from 'src/environments/environment';
import { CookieService } from './cookie.service';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private readonly serouceServerUrl = environment.apiUrl;

  constructor(private cookieService: CookieService) {}

  public url(context: string): string {
    if (isDevMode()) {
      console.log('IS DEV MODE');
      return `${environment.apiUrl}${context}`;
    } else {
      console.log('IS PROD MODE');
      return `${this.cookieService.getCookie('sespeCliApiUrl')}${context}`;
    }

    return `${this.serouceServerUrl}${context}`;
  }

    public authUrl(context: string): string {
      return this.url(`/authws${context}`);
    }

  public paymentUrl(context: string): string {
    return this.url(`/paymentws${context}`);
  }

  public appointmentUrl(context: string): string {
    return this.url(`/appointmentsws${context}`);
  }

  public biometricUrl(context: string): string {
    return this.url(`/biometricws${context}`);
  }

  public moztisUrl(context: string): string {
    return this.url(`/moztisws${context}`);
  }

    public drivingLicenseUrl(context: string): string {
    return this.url(`/drivinglicensews${context}`);
  }
}
