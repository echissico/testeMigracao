import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ClientService } from '../security/client.service';
import {
  ReferencePriceModel,
  ReferencePriceFilter,
  ReferencePricePage,
  ReferencePriceProposalModel,
} from './reference-price.model';
import { DistrictModel, ProvinceModel } from '../tenders/tender.model';

@Injectable({
  providedIn: 'root',
})
export class ReferencePriceService {
  private readonly supplierResourceUrl = '/referenceprices';
  private readonly url: string;

  constructor(private config: ClientService, private http: HttpClient) {
    this.url = this.config.url(this.supplierResourceUrl);
  }

  findReferencePrices(
    filter: ReferencePriceFilter
  ): Observable<ReferencePricePage> {
    return this.http.get<ReferencePricePage>(`${this.url}/filter`, {
      params: <any>filter,
    });
  }

  createProposal(proposal: ReferencePriceProposalModel): Observable<any> {
    return this.http.post(`${this.url}/create-proposal`, proposal);
  }

  findAllProvinces(): Observable<ProvinceModel[]> {
    return this.http.get<ProvinceModel[]>(`${this.url}/provinces`);
  }

  findDistricts(province: ProvinceModel): Observable<DistrictModel[]> {
    return this.http.get<DistrictModel[]>(`${this.url}/districts`, {
      params: <any>province,
    });
  }
}
