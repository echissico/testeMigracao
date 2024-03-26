import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from 'src/app/core/config.service';
import { CodeDescriptionModel } from '../models/shared.model';

@Injectable({
  providedIn: 'root',
})
export class UtilsService {
  private readonly authResourceUrl = '/utils';
  private readonly url: string;

  constructor(private config: ConfigService, private http: HttpClient) {
    this.url = config.getUrl(this.authResourceUrl);
  }
}
