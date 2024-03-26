import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from 'src/app/core/config.service';
import { TerritoryModel } from '../models/shared.model';

@Injectable({
  providedIn: 'root',
})
export class TerritoryService {
  private readonly authResourceUrl = '/territories';
  private readonly url: string;

  constructor(private config: ConfigService, private http: HttpClient) {
    this.url = config.getUrl(this.authResourceUrl);
  }

  getCountries(): Observable<TerritoryModel[]> {
    return this.http.get<TerritoryModel[]>(`${this.url}/countries`);
  }

  getProvinces(): Observable<TerritoryModel[]> {
    return this.http.get<TerritoryModel[]>(`${this.url}/provinces`);
  }

  getDistricts(provinceId: number): Observable<TerritoryModel[]> {
    return this.http.get<TerritoryModel[]>(
      `${this.url}/districts/${provinceId}`
    );
  }

  getAdministrativePosts(districtId: number): Observable<TerritoryModel[]> {
    return this.http.get<TerritoryModel[]>(
      `${this.url}/administrative-posts/${districtId}`
    );
  }
}
