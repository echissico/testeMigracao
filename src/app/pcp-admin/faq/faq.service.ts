import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { FaqModel } from './faq.model';
import { ClientService } from 'src/app/security/client.service';

@Injectable({
  providedIn: 'root',
})
export class FaqService {
  private readonly faqResourceUrl = '/faq';
  private readonly url: string;

  constructor(private config: ClientService, private http: HttpClient) {
    this.url = this.config.url(this.faqResourceUrl);
  }

  createFaq(faq: FaqModel): Observable<any> {
    return this.http.post(`${this.url}`, faq);
  }

  updateFaq(faq: FaqModel): Observable<any> {
    return this.http.put(`${this.url}`, faq);
  }

  findAllFaqs(): Observable<FaqModel[]> {
    return this.http.get<FaqModel[]>(`${this.url}`);
  }

  findFaq(id: number): Observable<FaqModel> {
    return this.http.get<FaqModel>(`${this.url}/${id}`);
  }

  deleteFaq(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
