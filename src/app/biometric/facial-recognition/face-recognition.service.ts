import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ClientService } from '../../security/client.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FacialRecognitionService {

  apiUrl: string;

  constructor(
    private config: ClientService,
    private http: HttpClient
  ) {
    this.apiUrl = this.config.biometricUrl('/facial');
  }

  // sendFaceCapture(): Observable<void> {
  //   return this.http.post<void>(`${this.apiUrl}/open`, {});
  // }

}

