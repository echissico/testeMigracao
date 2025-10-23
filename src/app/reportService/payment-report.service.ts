import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { RateService } from '../admin/rates/rates.service';
import { ClientService } from '../security/client.service';

@Injectable({
  providedIn: 'root'
})
export class PaymentReportService {

  private readonly report = '/request';
  private url;

  constructor(
    private http: HttpClient,
    private  clientService:ClientService,



  ) { }


  public generateReport(): Observable<any[]> {
    this.url =this.clientService.paymentUrl(`${this.report}/payment-report`)
    return this.http.get<any[]>(this.url)
  }

}
