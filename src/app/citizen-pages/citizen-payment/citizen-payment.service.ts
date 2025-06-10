import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { CitizenPaymentModel, CitizenPaymentRequestModel } from './citizen-payment.model';


@Injectable({
    providedIn: 'root'
})
export class CitizenPaymentService {


    private readonly ResourceUrl = '/paymentws/payment';
    private readonly url: string;

    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.ResourceUrl);
    }




}
