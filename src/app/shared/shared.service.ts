import { Injectable } from '@angular/core';
import { ClientService } from '../security/client.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SlideModel } from './shared.model';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  private readonly contentResourceUrl = '/content';
  private readonly url: string;

  constructor(private config: ClientService, private http: HttpClient) { 
    this.url = this.config.url(this.contentResourceUrl);
  }

  findFeaturedSlides(): Observable<SlideModel[]> {
    return this.http.get<SlideModel[]>(`${this.url}/slides`);
  }
}
