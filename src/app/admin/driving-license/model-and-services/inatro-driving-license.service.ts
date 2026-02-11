import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { DrivingLicenseAppointmentModel } from './moztis-driving-license.model';



@Injectable({
  providedIn: 'root',
})
export class InatroDrivingLicenseService {
  private readonly url: string;

  constructor(
    private config: ClientService,
    private http: HttpClient,
  ) {
    this.url = this.config.drivingLicenseUrl('');
  }

  getDrivingLicenseAppointments(): Observable<
    DrivingLicenseAppointmentModel[]
  > {
    return this.http.get<DrivingLicenseAppointmentModel[]>(
      `${this.url}/drivinglicense/appointments/summary`,
    );
  }

  getAppointmentById(id: number): Observable<DrivingLicenseAppointmentModel> {
    return this.http.get<DrivingLicenseAppointmentModel>(
      `${this.url}/drivinglicense/appointments/${id}`,
    );
  }

  appointmentReportByTransactionReference(
    transactionReference: string,
  ): Observable<ArrayBuffer> {
    return this.http.post(
      `${this.url}/drivinglicense/appointments/receipt`,
      { transactionReference },
      { responseType: 'arraybuffer' },
    );
  }
}
