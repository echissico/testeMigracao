import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClientService } from '../security/client.service';
import { AppointmentListModel, DelegationModel, SaonAppointmentRequestModel,
  SaonAppointmentResponseModel, SaonLocationModel, SaonServiceModel } from './appointment.model';

@Injectable({
  providedIn: 'root',
})
export class AppointmentService {

  private readonly url: string;

  constructor(
    private config: ClientService,
    private http: HttpClient
  ) {
    this.url = this.config.appointmentUrl('/appointments');
  }

  getService(code: String): Observable<SaonServiceModel> {
    return this.http.get<SaonServiceModel>(`${this.url}/service/${code}`);
  }

  getDelegations(code: String): Observable<DelegationModel[]> {
    return this.http.get<DelegationModel[]>(`${this.url}/delegations/${code}`);
  }

  getLocation(code: String): Observable<SaonLocationModel[]> {
    return this.http.get<SaonLocationModel[]>(`${this.url}/location/${code}`);
  }

  getAppointmentList(driverLicenseNumber: string): Observable<AppointmentListModel[]> {
    return this.http.get<AppointmentListModel[]>(`${this.url}/list/${driverLicenseNumber}`);
  }

  getAvailableSlots(serviceCode: string, locationCode: string, date: string): Observable<String[]> {
    const params = new HttpParams()
    .set('serviceCode', serviceCode)
    .set('locationCode', locationCode)
    .set('date', date);

    return this.http.get<string[]>(`${this.url}/availableTime`, { params });
  }

  getWeekendBlockedDates(serviceCode: string, delegationCode: string): Observable<String[]> {
    return this.http.get<String[]>(`${this.url}/blockedDates/weekends/${serviceCode}/${delegationCode}`);
  }

  createAppointment(requestAppointment: SaonAppointmentRequestModel): Observable<SaonAppointmentResponseModel> {
    return this.http.post<SaonAppointmentResponseModel>(`${this.url}`, requestAppointment);
  }


  public appointmentReportByTransactionReference(licensePlateReport: any){
    return this.http.post(`${this.url}` + `/receipt`, licensePlateReport, {responseType: 'arraybuffer'});
  }

}
