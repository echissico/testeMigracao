import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ClientService } from 'src/app/security/client.service';
import { MoztisVehicleDTO } from './moztis-vehicle.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MoztisVehicleService {
  private readonly ResourceUrl = '/vehicles';
  private readonly url: string;

  constructor(private config: ClientService, private http: HttpClient) {
    this.url = this.config.moztisUrl(this.ResourceUrl);
  }

  public searchVehicle(
    registrationNumber: string,
    chassisNumber: string,
    engineNumber: string
  ): Observable<MoztisVehicleDTO> {
    const params = new URLSearchParams();
    params.set('registrationNumber', registrationNumber);
    params.set('chassisNumber', chassisNumber);
    params.set('engineNumber', engineNumber);
    return this.http.get<MoztisVehicleDTO>(
      this.url + `/search/?${params.toString()}`
    );
  }
}
