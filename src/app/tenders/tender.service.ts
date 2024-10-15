import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { ClientService } from '../security/client.service';
import {
  TenderModel,
  ModalityModel,
  TenderStatus,
  TenderFilter,
  TenderPage,
  TenderDocumentModel,
  ContractingPlanFilter,
  ContractingPlanPage,
} from './tender.model';

@Injectable({
  providedIn: 'root',
})
export class TenderService {
  private readonly tenderResourceUrl = '/tenders';

  private readonly url: string;

  constructor(private config: ClientService, private http: HttpClient) {
    this.url = this.config.url(this.tenderResourceUrl);
  }

  findAllTenders(): Observable<TenderModel[]> {
    return this.http.get<TenderModel[]>(this.url);
  }

  findLaunchedTenders(filter: TenderFilter): Observable<TenderPage> {
    filter.size = 10;
    return this.http.get<TenderPage>(`${this.url}/launched`, {
      params: <any>filter,
    });
  }

  findTenders(filter: TenderFilter): Observable<TenderPage> {
    return this.http.get<TenderPage>(`${this.url}/filter`, {
      params: <any>filter,
    });
  }

  findDirectAwards(filter: TenderFilter): Observable<TenderPage> {
    return this.http.get<TenderPage>(`${this.url}/direct-awards`, {
      params: <any>filter,
    });
  }

  findTender(tenderNumber: string): Observable<TenderModel> {
    return this.http.get<TenderModel>(`${this.url}/${tenderNumber}`);
  }

  findTenderDocuments(tenderNumber: string): Observable<TenderDocumentModel[]> {
    return this.http.get<TenderDocumentModel[]>(
      `${this.url}/documents/${tenderNumber}`
    );
  }

  findAllModalities(): Observable<ModalityModel[]> {
    return this.http.get<ModalityModel[]>(`${this.url}/modalities`);
  }

  findTenderStatus(): Observable<TenderStatus[]> {
    const status: TenderStatus[] = [
      {
        code: 'LAUNCHED',
        name: 'Aberto',
      },
      {
        code: 'ADJUDICATED',
        name: 'Adjudicado',
      },
      {
        code: 'CANCELED',
        name: 'Cancelado',
      },
      {
        code: 'INVALIDATED',
        name: 'Invalidado',
      },
      {
        code: 'DESERTED',
        name: 'Deserto',
      },
    ];

    return of(status);
  }

  isFilterSet(filter: TenderFilter) {
    if (
      filter.tenderNumber ||
      filter.groupCode ||
      filter.modalityCode ||
      filter.provinceCode ||
      filter.tenderStatus ||
      filter.regime ||
      filter.ugbDescription ||
      filter.year
    ) {
      return true;
    }
    return false;
  }

  rebuildFilter(tenderFilter: TenderFilter): TenderFilter {
    let filter = {} as TenderFilter;
    if (tenderFilter.tenderNumber) {
      filter.tenderNumber = tenderFilter.tenderNumber;
    }
    if (tenderFilter.modalityCode) {
      filter.modalityCode = tenderFilter.modalityCode;
    }
    if (tenderFilter.groupCode) {
      filter.groupCode = tenderFilter.groupCode;
    }
    if (tenderFilter.provinceCode) {
      filter.provinceCode = tenderFilter.provinceCode;
    }
    if (tenderFilter.regime) {
      filter.regime = tenderFilter.regime;
    }
    if (tenderFilter.tenderStatus) {
      filter.tenderStatus = tenderFilter.tenderStatus;
    }
    if (tenderFilter.ugbDescription) {
      filter.ugbDescription = tenderFilter.ugbDescription;
    }
    if (tenderFilter.year) {
      filter.year = tenderFilter.year;
    }

    return filter;
  }

  findContractingPlans(
    filter: ContractingPlanFilter
  ): Observable<ContractingPlanPage> {
    return this.http.get<ContractingPlanPage>(
      `${this.url}/contracting-plan/filter`,
      { params: <any>filter }
    );
  }
}
