import { ConfigService } from './../core/config.service';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReportModel } from './report.model';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private readonly authResourceUrl = '/enterprises';
  private readonly url: string;

  constructor(private config: ConfigService, private http: HttpClient) {
    this.url = config.getUrl(this.authResourceUrl);
  }

  generateReport() {
    return this.http.get(`${this.url}/enterprisereport`, {responseType:'arraybuffer'});
  }

}
