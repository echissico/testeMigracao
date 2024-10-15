import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ClientService } from '../security/client.service';
import {
  SupplierModel,
  SupplierFilter,
  SupplierPage,
  SupplierDocumentModel,
  IndustryModel,
  EnrolmentRequestModel,
  EnrolmentRequestIndustryModel,
  SupplierViolationPage,
  SupplierEnrolmentModel,
  EnrolmentDetailModel,
  CAESectionModel,
} from './supplier.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierService {
  private readonly supplierResourceUrl = '/suppliers';
  private readonly url: string;

  constructor(private config: ClientService, private http: HttpClient) {
    this.url = this.config.url(this.supplierResourceUrl);
  }

  findSuppliers(filter: SupplierFilter): Observable<SupplierPage> {
    return this.http.get<SupplierPage>(`${this.url}/filter`, {
      params: <any>filter,
    });
  }

  findSupplier(nuit: string): Observable<SupplierModel> {
    return this.http.get<SupplierModel>(`${this.url}/nuit/${nuit}`);
  }

  isEnrolled(nuit: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.url}/is-enrolled/${nuit}`);
  }

  findSupplierDocuments(nuit: string): Observable<SupplierDocumentModel[]> {
    return this.http.get<SupplierDocumentModel[]>(
      `${this.url}/documents/${nuit}`
    );
  }

  findFinalizedEnrollments(nuit: string): Observable<SupplierEnrolmentModel[]> {
    return this.http.get<SupplierEnrolmentModel[]>(
      `${this.url}/finalized-enrollments?nuit=${nuit}`
    );
  }

  findDisabledDocuments(nuit: string): Observable<SupplierDocumentModel[]> {
    return this.http.get<SupplierDocumentModel[]>(
      `${this.url}/disabled-documents?nuit=${nuit}`
    );
  }

  findPreventedSuppliers(
    filter: SupplierFilter
  ): Observable<SupplierViolationPage> {
    return this.http.get<SupplierViolationPage>(`${this.url}/prevented`, {
      params: <any>filter,
    });
  }

  findAllIndustries(): Observable<IndustryModel[]> {
    return this.http.get<IndustryModel[]>(`${this.url}/industries`);
  }

  findAllCAESections(): Observable<CAESectionModel[]> {
    return this.http.get<CAESectionModel[]>(`${this.url}/cae-sections`);
  }

  findIndustries(filter: IndustryModel): Observable<IndustryModel[]> {
    return this.http.get<IndustryModel[]>(`${this.url}/industries/search/q`, {
      params: <any>filter,
    });
  }

  submitEnrollmentRequest(
    enrolmentRequest: EnrolmentRequestModel,
    industryIds: number[]
  ): Observable<any> {
    return this.http.post(
      `${this.url}/submit-enrollment-request?industryIds=${industryIds}`,
      enrolmentRequest
    );
  }

  submitEnrollmentUpdateRequest(
    enrolmentRequest: EnrolmentRequestModel,
    industryIds: number[]
  ): Observable<any> {
    return this.http.post(
      `${this.url}/submit-enrollment-update-request?industryIds=${industryIds}`,
      enrolmentRequest
    );
  }

  submitRequest(id: any): Observable<any> {
    return this.http.post(`${this.url}/submit-request/${id}`, null);
  }

  findEnrolmentRequests(nuit: string): Observable<EnrolmentRequestModel[]> {
    return this.http.get<EnrolmentRequestModel[]>(
      `${this.url}/enrolment-requests/${nuit}`
    );
  }

  findRequiredDocuments(
    personType: string,
    industryIds: number[]
  ): Observable<SupplierDocumentModel[]> {
    return this.http.get<SupplierDocumentModel[]>(
      `${this.url}/required-docs?personType=${personType}&industryIds=${industryIds}`
    );
  }

  findEnrollmentDetails(
    enrollmentId: number
  ): Observable<EnrolmentDetailModel[]> {
    return this.http.get<EnrolmentDetailModel[]>(
      `${this.url}/enrollment-details?enrollmentId=${enrollmentId}`
    );
  }
  checkEnrollments(
    dto: EnrolmentRequestModel
  ): Observable<EnrolmentRequestModel> {
    return this.http.get<EnrolmentRequestModel>(
      `${this.url}/check-enrollments?nuit=${dto.supplierNuit}&type=${dto.personType}`
    );
  }

  checkEnrollmentRequests(
    dto: EnrolmentRequestModel
  ): Observable<EnrolmentRequestModel> {
    return this.http.get<EnrolmentRequestModel>(
      `${this.url}/check-enrollment-requests?nuit=${dto.supplierNuit}&personType=${dto.personType}&requestType=${dto.requestType}`
    );
  }
}
