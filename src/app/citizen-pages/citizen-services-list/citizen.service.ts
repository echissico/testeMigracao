import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';

@Injectable({
  providedIn: 'root'
})
export class CitizenService {


  private readonly delegationsUrl = '/authws/organizations';
  private readonly profilesUrl = '/authws/profiles';
  private url;

  constructor(
    private http: HttpClient,
    private config: ClientService,
  ) { }

  public getINATRODelegations(): Observable<any[]> {
    this.url = this.config.url(`${this.delegationsUrl}`);
    return this.http.get<any[]>(this.url);
  }

  public getProfiles(): Observable<any[]> {
    this.url = this.config.url(`${this.profilesUrl}`);
    return this.http.get<any[]>(this.url);
  }

}
