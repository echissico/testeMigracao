import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from 'src/app/core/config.service';
import { TerritoryModel } from '../models/shared.model';
import { ProfileModel } from 'src/app/user/user.model';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private readonly authResourceUrl = '/profile';
  private readonly url: string;

  constructor(
    private config: ConfigService,
    private http: HttpClient
  ) {
    this.url = config.getUrl(this.authResourceUrl);
  }

  getAll(): Observable<ProfileModel[]> {
    return this.http.get<ProfileModel[]>(`${this.url}`);
  }

}
