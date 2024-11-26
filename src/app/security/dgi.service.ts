import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ClientService } from '../security/client.service';
import { DgiPersonModel } from './dgi.model';

@Injectable({
  providedIn: 'root',
})
export class DgiService {
  private readonly dgiResourceUrl = '/dgi';
  private readonly url: string;

  constructor(private config: ClientService, private http: HttpClient) {
    this.url = this.config.url(this.dgiResourceUrl);
  }

  findDgiPerson(nuit: string): Observable<DgiPersonModel> {
    return this.http.get<DgiPersonModel>(`${this.url}/${nuit}`);
  }
}
