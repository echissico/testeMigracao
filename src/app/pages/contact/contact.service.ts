import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ClientService } from '../../security/client.service';
import { Mail } from './mail.model';

@Injectable({
    providedIn: 'root'
})
export class ContactService {

    private readonly contractResourceUrl = '/contact-us';
    private readonly url: string;

    constructor(private config: ClientService, private http: HttpClient) {
        this.url = this.config.url(this.contractResourceUrl);
    }
  
    sendMail(mail: Mail): Observable<Mail> {
        return this.http.post<Mail>(`${this.url}`, mail);
    }

}