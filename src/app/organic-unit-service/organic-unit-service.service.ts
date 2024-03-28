import { Router } from '@angular/router';
import { ConfigService } from './../core/config.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { CodeDescriptionModel } from '../shared/models/shared.model';
import { OrganicUnitServiceModel, ParameterizeModel } from './organic-unit-servece.model';

@Injectable({
  providedIn: 'root',
})
export class OrganicUnitService {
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



  // parametizacao


  getAllParameterization(): Observable<ParameterizeModel[]> {
    this.url = this.config.getUrl(this.parameterizationResourceUrl);
    return this.http.get<ParameterizeModel[]>(`${this.url}/disponivel`);
  }


  getByConforme(conformance: string): Observable<ParameterizeModel[]> {
    this.url = this.config.getUrl(this.parameterizationResourceUrl);
    return this.http.get<ParameterizeModel[]>(`${this.url}/disponivel/${conformance}`);
  }


  create( parameterize: ParameterizeModel): Observable<ParameterizeModel> {
    this.url = this.config.getUrl(this.parameterizationResourceUrl);
    return this.http.post<ParameterizeModel>(`${this.url}`, parameterize);
  }

 
}
