import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { ClientService } from '../../security/client.service';
import { StatsDataModel } from './stats.model';

@Injectable({
  providedIn: 'root',
})
export class StatsService {
  private readonly statsUrl = '/stats';
  private readonly url: string;

  constructor(private config: ClientService, private http: HttpClient) {
    this.url = this.config.url(this.statsUrl);
  }

  getStatsData(): Observable<StatsDataModel> {
    return this.http.get<StatsDataModel>(this.url);
  }
}
