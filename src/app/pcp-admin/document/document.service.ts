import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ClientService } from 'src/app/security/client.service';
import { DocumentCategoryModel, DocumentModel } from './document.model';

@Injectable({
  providedIn: 'root',
})
export class DocumentService {
  private readonly documentResourceUrl = '/document';
  private readonly url: string;

  constructor(private config: ClientService, private http: HttpClient) {
    this.url = this.config.url(this.documentResourceUrl);
  }

  findAllCategories(): Observable<DocumentCategoryModel[]> {
    return this.http.get<DocumentCategoryModel[]>(`${this.url}/categories`);
  }

  createDocument(doc: DocumentModel): Observable<any> {
    return this.http.post(`${this.url}`, doc);
  }

  updateDocument(doc: DocumentModel): Observable<any> {
    return this.http.put(`${this.url}`, doc);
  }

  findAllDocuments(): Observable<DocumentModel[]> {
    return this.http.get<DocumentModel[]>(`${this.url}`);
  }

  findDocument(id: number): Observable<DocumentModel> {
    return this.http.get<DocumentModel>(`${this.url}/${id}`);
  }

  findDocumentsByCategoryName(
    category: DocumentCategoryModel
  ): Observable<DocumentModel[]> {
    return this.http.get<DocumentModel[]>(`${this.url}/by-category/`, {
      params: <any>category,
    });
  }

  deleteDocument(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
