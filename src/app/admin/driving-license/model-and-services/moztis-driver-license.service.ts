import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { MoztisDriverDTO } from './moztis-driving-license.model';


@Injectable({
    providedIn: 'root'
})
export class MoztisDriverLicenseService {

  private readonly ResourceUrl = '/moztisDriving';
  private readonly url: string;

  constructor(
    private config: ClientService,
    private http: HttpClient
  ) {
      this.url = this.config.paymentUrl(this.ResourceUrl);
  }

  public findByDriverLicenseNumber(driverLicenseNumber: string, docType: String): Observable<MoztisDriverDTO> {

    console.log('Consultando dados do motorista com número de carta:', driverLicenseNumber, 'e tipo de documento:', docType);
    return this.http.get<MoztisDriverDTO>(
      this.url+`/driverLicenseNumber/${driverLicenseNumber}/docType/${docType}`
     );
  }

}

