import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import {
  ItemModel,
  ItemGroupModel,
  CatalogFilter,
  CatalogPage,
  ItemProposalModel,
  ItemFamilyModel,
  ItemSubgroupModel,
  MetaItemModel,
  AcquisitionUnitModel,
} from './catalog.model';
import { ClientService } from '../security/client.service';

@Injectable({
  providedIn: 'root',
})
export class CatalogService {
  private readonly catalogUrl = '/items';
  private readonly url: string;

  constructor(private config: ClientService, private http: HttpClient) {
    this.url = this.config.url(this.catalogUrl);
  }

  findItems(filter: CatalogFilter): Observable<CatalogPage> {
    return this.http.get<CatalogPage>(`${this.url}/filter`, {
      params: <any>filter,
    });
  }

  findAllGroups(): Observable<ItemGroupModel[]> {
    return this.http.get<ItemGroupModel[]>(`${this.url}/groups`);
  }

  createProposal(proposal: ItemProposalModel): Observable<any> {
    return this.http.post(`${this.url}/create-proposal`, proposal);
  }

  findFamilies(): Observable<ItemFamilyModel[]> {
    return this.http.get<ItemFamilyModel[]>(`${this.url}/families`);
  }

  findGroupsByFamily(family: ItemFamilyModel): Observable<ItemGroupModel[]> {
    return this.http.get<ItemGroupModel[]>(`${this.url}/groups-by-family`, {
      params: <any>family,
    });
  }

  findSubgroupsByGroup(group: ItemGroupModel): Observable<ItemSubgroupModel[]> {
    return this.http.get<ItemSubgroupModel[]>(
      `${this.url}/subgroups-by-group`,
      {
        params: <any>group,
      }
    );
  }

  findMetaitemsBySubgroup(
    subgroup: ItemSubgroupModel
  ): Observable<MetaItemModel[]> {
    return this.http.get<MetaItemModel[]>(`${this.url}/metaitems-by-subgroup`, {
      params: <any>subgroup,
    });
  }

  findItemsByMeta(meta: MetaItemModel): Observable<ItemModel[]> {
    return this.http.get<ItemModel[]>(`${this.url}/items-by-meta`, {
      params: <any>meta,
    });
  }

  findAcquisitionUnitsByMeta(
    meta: MetaItemModel
  ): Observable<AcquisitionUnitModel[]> {
    return this.http.get<AcquisitionUnitModel[]>(
      `${this.url}/acquisition-units-by-meta`,
      {
        params: <any>meta,
      }
    );
  }
}
