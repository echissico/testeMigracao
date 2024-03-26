import {
  EnterpriseTypeModel,
  EnterpriseClassificationModel,
  CareerModel,
  ServiceTypeModel,
  RoomTypeModel,
  EnterpriseCategoryModel,
} from './settings.model';
import { ConfigService } from './../core/config.service';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  private readonly authResourceUrl = '/settings';
  private readonly url: string;

  constructor(private config: ConfigService, private http: HttpClient) {
    this.url = config.getUrl(this.authResourceUrl);
  }

  findEnterpriseTypes(): Observable<EnterpriseTypeModel[]> {
    return this.http.get<EnterpriseTypeModel[]>(`${this.url}/enterprise-types`);
  }

  findEnterpriseCategories(): Observable<EnterpriseCategoryModel[]> {
    return this.http.get<EnterpriseCategoryModel[]>(
      `${this.url}/enterprise-categories`
    );
  }

  findEnterpriseClassifications(): Observable<EnterpriseClassificationModel[]> {
    return this.http.get<EnterpriseClassificationModel[]>(
      `${this.url}/enterprise-classifications`
    );
  }

  findCareers(): Observable<CareerModel[]> {
    return this.http.get<CareerModel[]>(`${this.url}/careers`);
  }

  findServiceTypes(): Observable<ServiceTypeModel[]> {
    return this.http.get<ServiceTypeModel[]>(`${this.url}/service-types`);
  }

  findRoomTypes(): Observable<RoomTypeModel[]> {
    return this.http.get<RoomTypeModel[]>(`${this.url}/room-types`);
  }
}
