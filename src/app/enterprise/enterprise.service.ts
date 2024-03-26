import { Router } from '@angular/router';
import { ConfigService } from './../core/config.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { CodeDescriptionModel } from '../shared/models/shared.model';
import {
  conformanceDTO,
  EnterpriseModel,
  PreRegistrationDTO,
} from './enterprise.model';

@Injectable({
  providedIn: 'root',
})
export class EnterpriseService {
  private readonly authResourceUrl = '/enterprises';
  private readonly url: string;

  constructor(
    private config: ConfigService,
    private http: HttpClient,
    private router: Router
  ) {
    this.url = this.config.getUrl(this.authResourceUrl);
  }

  preRegisterEnterprises(dto: PreRegistrationDTO): Observable<any> {
    return this.http.post(`${this.url}/pre-register`, dto);
  }

  registerEnterprise(dto: EnterpriseModel): Observable<any> {
    return this.http.post(`${this.url}/register`, dto);
  }

  updateEnterprise(dto: EnterpriseModel): Observable<any> {
    return this.http.put(`${this.url}`, dto);
  }

  submitEnterprise(id: number): Observable<any> {
    return this.http.post(`${this.url}/submit/${id}`, id);
  }

  findEnterprises(filter: EnterpriseModel): Observable<EnterpriseModel[]> {
    return this.http.get<EnterpriseModel[]>(`${this.url}/search/q?`, {
      params: <any>this.cleanFilter(filter),
    });
  }

  findAllEnterprises(filter: any): Observable<EnterpriseModel[]> {
    return this.http.get<EnterpriseModel[]>(`${this.url}`, {
      params: <any>filter,
    });
  }

  findEnterprisesByRepresentative(nuit: string): Observable<EnterpriseModel[]> {
    return this.http.get<EnterpriseModel[]>(
      `${this.url}/search/representative/${nuit}`
    );
  }

  findEnterprisesByProvince(provinceId: any): Observable<EnterpriseModel[]> {
    return this.http.get<EnterpriseModel[]>(
      `${this.url}/province/${provinceId}`
    );
  }

  findEnterprise(uuid: string): Observable<EnterpriseModel> {
    return this.http.get<EnterpriseModel>(`${this.url}/search/uuid/${uuid}`);
  }

  assignConformance(dto: conformanceDTO): Observable<any> {
    return this.http.post(`${this.url}/conformance`, dto);
  }

  generateReport(nuit: string): Observable<any> {
    return this.http.get(`${this.url}/enterprisereport/${nuit}`, {responseType:'arraybuffer'});
  }


  public cleanFilter(filter: any): any {
    for (let [key, value] of Object.entries(filter)) {
      if (!value) {
        delete filter[key];
      }
    }
    return filter;
  }
}
