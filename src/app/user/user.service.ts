import { Router } from '@angular/router';
import { ConfigService } from './../core/config.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { EmployeeModel, PasswordDTO, UserModel, UserRecovery } from './user.model';
import { CodeDescriptionModel } from '../shared/models/shared.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly authResourceUrl = '/users';
  private readonly url: string;

  constructor(
    private config: ConfigService,
    private http: HttpClient,
    private router: Router
  ) {
    this.url = this.config.getUrl(this.authResourceUrl);
  }

  addUser(dto: UserModel): Observable<any> {
    return this.http.post(`${this.url}`, dto);
  }

  updateUser(dto: UserModel): Observable<any> {
    return this.http.put(`${this.url}`, dto);
  }

  inactivateUser(dto: UserModel): Observable<any> {
    return this.http.post(`${this.url}/inactivate`, dto);
  }

  activateUser(dto: UserModel): Observable<any> {
    return this.http.post(`${this.url}/activate`, dto);
  }

  resetPassword(dto: UserRecovery): Observable<any> {
    return this.http.post(`${this.url}/reset-password`, dto);
  }

  changePassword(dto: PasswordDTO): Observable<any> {
    return this.http.post(`${this.url}/change-password`, dto);
  }

  getAllUsers(): Observable<UserModel[]> {
    return this.http.get<UserModel[]>(`${this.url}`);
  }

  getUserByUsername(username: any): Observable<UserModel> {
    return this.http.get<UserModel>(`${this.url}/${username}`);
  }

  getUserByEmail(email: any): Observable<UserModel> {
    return this.http.get<UserModel>(`${this.url}/email/${email}`);
  }

  getAllByOrganic(organicCode: string): Observable<UserModel[]> {
    return this.http.get<UserModel[]>(`${this.url}/organic/${organicCode}`);
  }

  getRoles(): Observable<CodeDescriptionModel[]> {
    return this.http.get<CodeDescriptionModel[]>(`${this.url}/roles`);
  }

  getAccessLevels(): Observable<string[]> {
    return this.http.get<string[]>(`${this.url}/access-levels`);
  }

  getEmployee(nuit: number): Observable<EmployeeModel> {
    return this.http.get<EmployeeModel>
    (`${this.config.getUrl("/ecaf")}/validate/${nuit}`);
  }

  getAllByNameAndUsernameAndOrganicUnit(name: string, username: string, organicCode: string, organicDescription: string): Observable<UserModel[]> {
    return this.http.get<UserModel[]>(`${this.url}/${name}/${username}/${organicCode}/${organicDescription}`);
  }

}
