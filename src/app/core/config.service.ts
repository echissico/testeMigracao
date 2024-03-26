import { Injectable, isDevMode } from '@angular/core';
import { environment } from 'src/environments/environment';
import { CookieService } from './cookie.service';

@Injectable({
  providedIn: 'root',
})
export class ConfigService {
  private readonly resourceServerUrl = environment.MRNT_API_URL;

  constructor(
    private cookieService: CookieService
  ) {}
  

  public url(context: string): string {
    if (isDevMode()) {
      console.log("IS DEV MODE")
      return `${environment.MRNT_API_URL}${context}`;
      // return `${this.cookieService.getCookie('mrntApiUrl')}${context}`;
    } else {
      console.log("IS PROD MODE")
      return `${this.cookieService.getCookie('mrntApiUrl')}${context}`;
    }
  }


  public nuiturl(context: string): string {
    if (isDevMode()) {
      console.log("IS DEV MODE")
      return `${environment.MRNT_API_URL}${context}`;
      // return `${this.cookieService.getCookie('nuitUrl')}${context}`;
    } else {
      console.log("IS PROD MODE")
      return `${this.cookieService.getCookie('nuitUrl')}${context}`;
    }
  }
 
  public getUrl(resource: string): string {
    return this.url(`${resource}`);
  }

  public getNuitUrl(resource: string): string {
    return this.nuiturl(`${resource}`);
  }

}
