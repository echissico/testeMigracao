import { Router } from '@angular/router';
import { ConfigService } from './../core/config.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { CodeDescriptionModel } from '../shared/models/shared.model';
import { OrganicUnitModel, OrganicUnitServiceModel, ParameterizeModel } from './organic-unit-servece.model';

@Injectable({
  providedIn: 'root',
})
export class OrganicUnitService {

    private readonly organicUnitResourceUrl = '/organicUnit';
    private readonly organicUnitServiceResourceUrl = '/organicUnitservice';
    private readonly parameterizationResourceUrl = '/parametrizacao';
    private  url: string;

  constructor(
    private config: ConfigService,
    private http: HttpClient,
    private router: Router
  ) {
    // this.url = this.config.getUrl(this.authResourceUrl);
  }



  getByOrganicUnitService(organicUnitService: string): Observable<OrganicUnitServiceModel[]> {
    this.url = this.config.getUrl(this.organicUnitServiceResourceUrl);
    return this.http.get<OrganicUnitServiceModel[]>(`${this.url}/${organicUnitService}`);
  }



  // organic Unit ////////////////////////////////////////////////////////////////////////////////////////////////////////


  getOnlySector(): Observable<String[]> {
    this.url = this.config.getUrl(this.organicUnitResourceUrl);
    return this.http.get<String[]>(`${this.url}/sector`);
  }

  getBySector(sector: string): Observable<OrganicUnitModel[]> {
    this.url = this.config.getUrl(this.organicUnitResourceUrl);
    return this.http.get<OrganicUnitModel[]>(`${this.url}/sector/${sector}`);
  }

  getProvince(sector: string): Observable<String[]> {
    this.url = this.config.getUrl(this.organicUnitResourceUrl);
    return this.http.get<String[]>(`${this.url}/location/${sector}`);
  }

  getOrganic(sector: string, locationDescription: string): Observable<OrganicUnitModel[]> {
    this.url = this.config.getUrl(this.organicUnitResourceUrl);
    return this.http.get<OrganicUnitModel[]>(`${this.url}/organic/${sector}/${locationDescription}`);
  }





  // parametizacao////////////////////////////////////////////////////////////////////////////////////////////////////////

  getById(id: number): Observable<ParameterizeModel> {
    this.url = this.config.getUrl(this.parameterizationResourceUrl);
    return this.http.get<ParameterizeModel>(`${this.url}/id/${id}`);
  }

  getAllParameterization(): Observable<ParameterizeModel[]> {
    this.url = this.config.getUrl(this.parameterizationResourceUrl);
    return this.http.get<ParameterizeModel[]>(`${this.url}/disponivel`);
  }

  getAllByOrganic(organic: string): Observable<ParameterizeModel[]> {
    this.url = this.config.getUrl(this.parameterizationResourceUrl);
    return this.http.get<ParameterizeModel[]>(`${this.url}/all/${organic}`);
  }

  getAllByOrganicAndStatus(organic: string, status: boolean): Observable<ParameterizeModel[]> {
    this.url = this.config.getUrl(this.parameterizationResourceUrl);
    return this.http.get<ParameterizeModel[]>(`${this.url}/all/${organic}/status/${status}`);
  }

  getAllByOrganicAndApproved(organic: string): Observable<ParameterizeModel[]> {
    this.url = this.config.getUrl(this.parameterizationResourceUrl);
    return this.http.get<ParameterizeModel[]>(`${this.url}/all/${organic}/approved`);
  }

  getByConforme(conformance: string): Observable<ParameterizeModel[]> {
    this.url = this.config.getUrl(this.parameterizationResourceUrl);
    return this.http.get<ParameterizeModel[]>(`${this.url}/disponivel/${conformance}`);
  }

  getByOrganicUnitAndConformance(organicUnit: string, conformance: string): Observable<ParameterizeModel[]> {
    this.url = this.config.getUrl(this.parameterizationResourceUrl);
    return this.http.get<ParameterizeModel[]>(`${this.url}/disponivel/${organicUnit}/${conformance}`);
  }

  getConformancePending(organicCode: string ): Observable<ParameterizeModel[]> {
    this.url = this.config.getUrl(this.parameterizationResourceUrl);
    return this.http.get<ParameterizeModel[]>(`${this.url}/conformidadePendente/${organicCode}`);
  }


  create( parameterize: ParameterizeModel): Observable<ParameterizeModel> {
    this.url = this.config.getUrl(this.parameterizationResourceUrl);
    return this.http.post<ParameterizeModel>(`${this.url}`, parameterize);
  }


}
