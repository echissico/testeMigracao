import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ClientService } from '../../security/client.service';
import { Observable } from 'rxjs';
import { FingerprintDTO } from './fingerprint.model';

@Injectable({
  providedIn: 'root'
})
export class FingerPrintsService {

  apiUrl: string;

  constructor(
    private config: ClientService,
    private http: HttpClient
  ) {
    this.apiUrl = this.config.biometricUrl('/fingerprint');
  }

  open(): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/open`, {});
  }

  close(): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/close`, {});
  }

  capture(): Observable<FingerprintDTO> {
    return this.http.get<FingerprintDTO>(`${this.apiUrl}/capture`);
  }
}

