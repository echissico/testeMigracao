import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { InputPaymentReportModel, PaymentModel, PaymentReportModel, PaymentRequestModel } from './payment.model';
import { MoztizRequestDTO } from '../rates/rate.model';


@Injectable({
    providedIn: 'root'
})
export class PaymentService {


  private readonly ResourceUrl = '/licensingws/payments';
  private readonly ResourceUrlNew = '/licensingws/payment';
  private readonly url: string;
    private readonly ResourceRate = '/licensingws/rate';


    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.ResourceUrl);
    }


    /** Payment */


    public requestReference(payment: PaymentRequestModel): Observable<PaymentModel> {
      return this.http.post<PaymentModel>(this.config.url(
        `${this.ResourceUrlNew}/reference`), payment);
    }


    public paymentByMpesa(payment: PaymentRequestModel): Observable<PaymentModel> {
      return this.http.post<PaymentModel>(this.config.url(
        `${this.ResourceUrlNew}/instantPayment`), payment);
    }

    public paymentByCard(payment: PaymentRequestModel): Observable<PaymentModel> {
      return this.http.post<PaymentModel>(this.config.url(
        `${this.ResourceUrlNew}/instantPayment`), payment);
    }

    public findByChassiAndStatus(docNumber: string, type: number): Observable<PaymentReportModel[]> {
      return this.http.get<PaymentReportModel[]>(this.config.url(
        `${this.ResourceUrlNew}/payed/${docNumber}/type/${type}`));
    }

    public checkPaymentStatus(referenceIdentifier: String): Observable<PaymentModel>{
      return this.http.get<PaymentModel>(this.config.url(`${this.ResourceUrlNew}/checkPaymentStatus/referenceIdentifier/${referenceIdentifier}`));
    }



    /** Payments */
    public reportInvoice(licensePlateReport: any){
      return this.http.post(this.config.url(`${this.ResourceUrl}`) + `/invoice`, licensePlateReport, {responseType: 'arraybuffer'});
    }

    public reportRecipt(licensePlateReport: any){
      return this.http.post(this.config.url(`${this.ResourceUrl}`) + `/receipt`, licensePlateReport, {responseType: 'arraybuffer'});
    }

    public generateCertificate(moztizRequestDTO: MoztizRequestDTO): Observable<any> {
      return this.http.post(
        `${this.config.url(this.ResourceUrl)}/find-by/numberPlateOrChassi`,
        moztizRequestDTO,
        { responseType: 'arraybuffer' }
      );
    }


    public getReference(serviceCode: String): Observable<PaymentModel>{
      return this.http.get<PaymentModel>(this.config.url(`${this.ResourceUrl}/generate`));
    }

    public generateReport(paymentModel: InputPaymentReportModel): Observable<any> {
      const apiUrl = this.config.url(`${this.ResourceUrl}/payment-report`);

      console.log("Dados a serem enviados:", paymentModel);
      console.log("URL da API:", apiUrl);

      // Realiza a requisição POST com o corpo
      return this.http.post<any>(apiUrl, paymentModel, { responseType: 'blob' as 'json' });
    }


    public findAllRates(): Observable<any> {
      const apiUrl = this.config.url(`${this.ResourceRate}/find-all`);

      return this.http.get<any>(apiUrl);
    }




    //  public generateReporit(paymentModel: PaymentModel): Observable<any> {
    //    const apiUrl = this.config.url(`${this.ResourceUrl}/payment-report`);

    //    const headers = new HttpHeaders({
    //     'Accept': paymentModel.reportType === 'pdf' ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    //   });
    //   console.log("Dados a serem enviados:", paymentModel);
    //   console.log("URL da API:", apiUrl);

    //   // Realiza a requisição POST com o corpo
    //   return this.http.post<any>(apiUrl, paymentModel, {headers, responseType: 'blob' as 'json' });
    // }


}
