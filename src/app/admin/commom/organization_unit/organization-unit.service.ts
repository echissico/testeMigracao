import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { OrganizationUnitModel } from './organization_unit.model';

@Injectable({
  providedIn: 'root'
})
export class OrganizationUnitService {

  private readonly report = '/organizations';
  private url;

  constructor(
    private http: HttpClient,
    private  clientService:ClientService,
  ) { }

  public getOrganizationUnit(): Observable<OrganizationUnitModel[]> {
    this.url =this.clientService.authUrl(`${this.report}/activedOrganic`)
    return this.http.get<OrganizationUnitModel[]>(this.url)
  }

}
