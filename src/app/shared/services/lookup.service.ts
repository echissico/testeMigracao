import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from 'src/app/core/config.service';
import { CodeDescriptionModel, TerritoryModel } from '../models/shared.model';

@Injectable({
  providedIn: 'root',
})
export class LookupService {
  private readonly authResourceUrl = '/lookups';
  private readonly url: string;

  constructor(private config: ConfigService, private http: HttpClient) {
    this.url = config.getUrl(this.authResourceUrl);
  }

  getEnterpriseTypes(): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(
      `${this.url}/enterprise-types`
    );
  }

  getEnterpriseCategories(typeId: number): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(
      `${this.url}/enterprise-categories/${typeId}`
    );
  }

  getAllEnterpriseCategories(): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(
      `${this.url}/enterprise-categories/all`
    );
  }

  getEnterpriseClassifications(
    typeId: number
  ): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(
      `${this.url}/enterprise-classifications/${typeId}`
    );
  }

  getAllEnterpriseClassifications(): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(
      `${this.url}/enterprise-classifications/all`
    );
  }


  getCareers(typeId: number): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(
      `${this.url}/carees-by-type/${typeId}`
    );
  }

  getAllCareers(): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(
      `${this.url}/carees-by-type/all`
    );
  }

  getCareersClassification(typeId: number): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(
      `${this.url}/carees-classification-by-type/${typeId}`
    );
  }

  getAllCareersClassification(): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(
      `${this.url}/carees-classification-by-type/all`
    );
  }

  getUniversity(typeId: number): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(
      `${this.url}/university/${typeId}`
    );
  }

  getAllUniversity(): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(
      `${this.url}/university/all`
    );
  }

  getRoomTypes(): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(`${this.url}/room-types`);
  }

  getBanks(): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(`${this.url}/banks`);
  }

  getEnterpriseSituations(): CodeDescriptionModel[] {
    return [
      {
        code: 'OPEN',
        description: 'Aberto',
      },
      {
        code: 'CLOSED',
        description: 'Fechado',
      },
    ];
  }

  getEnterpriseStatus(situation: string): CodeDescriptionModel[] {
    const allStatus = [
      {
        parentId: 'OPEN',
        code: 'FULL_FUNCTIONING',
        description: 'Funcionamento pleno',
      },
      {
        parentId: 'OPEN',
        code: 'IN_REHABILITATION',
        description: 'Em reabilitação',
      },
      {
        parentId: 'OPEN',
        code: 'UNDER_EXPANSION',
        description: 'Em ampliação',
      },
      {
        parentId: 'CLOSED',
        code: 'DEFINITIVE',
        description: 'Definitivo',
      },
      {
        parentId: 'CLOSED',
        code: 'INDEFINITELY',
        description: 'Por tempo indeterminado',
      },
      {
        parentId: 'CLOSED',
        code: 'IN_REHABILITATION',
        description: 'Em reabilitação',
      },
      {
        parentId: 'CLOSED',
        code: 'UNDER_EXPANSION',
        description: 'Em ampliação',
      },
    ];
    return allStatus.filter((status) => status.parentId === situation);
  }

  getDocumentTypes(): CodeDescriptionModel[] {
    return [
      {
        code: 'ALVARA_LICENCA',
        description: 'Alvará/Licença',
      },
      {
        code: 'BI',
        description: 'BI',
      },
      {
        code: 'DIRE',
        description: 'DIRE',
      },
    ];
  }

  getRevenueType(): CodeDescriptionModel[] {
    return [
      {
        code: 'ACOMMODATION',
        description: 'Receita de alojamento',
      },
      {
        code: 'CATERING',
        description: 'Receita de restauração',
      },
      {
        code: 'CONFERENCE_ROOMS',
        description: 'Receita de sala de conferencia',
      },
      {
        code: 'SPORT_HUNTING',
        description: 'Receita de caça desportiva',
      },
      {
        code: 'OTHER',
        description: 'Outras receitas',
      },
    ];
  }
}
