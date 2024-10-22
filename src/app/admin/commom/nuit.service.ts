import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { NuitDetails } from './commom.model';
import { ClientService } from 'src/app/security/client.service';

@Injectable({
  providedIn: 'root'
})

export class NuitService {

  private readonly nuitUrl = '/licensingws/nuit';
  private url;

  constructor(
    private http: HttpClient,
    private config: ClientService,
  ) { }

  public getNuitDetails(nuit): Observable<NuitDetails> {
    this.url = this.config.url(`${this.nuitUrl}/${nuit}`);
    return this.http.get<NuitDetails>(this.url);
  }

  public getCitizenNuitDetails(nuit): Observable<NuitDetails> {
    this.url = this.config.url(`${this.nuitUrl}/external/${nuit}`), { headers: { 'Skip-Interceptor': 'true' } };
    return this.http.get<NuitDetails>(this.url);
  }

  //use it without authentication
  public getNuitDetailsExternal(nuit): Observable<NuitDetails> {
    this.url = this.config.url(`${this.nuitUrl}/external/${nuit}`), { headers: { 'Skip-Interceptor': 'true' } };
    return this.http.get<NuitDetails>(this.url);
  }
}
