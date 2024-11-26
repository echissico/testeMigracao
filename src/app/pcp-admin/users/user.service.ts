import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClientService } from 'src/app/security/client.service';
import { SignupRequestPayload } from 'src/app/security/security.model';
import { UserFilter, UserModel, UserPage } from './user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly userResourceUrl = '/users';
  private readonly url: string;

  constructor(private config: ClientService, private http: HttpClient) {
    this.url = this.config.url(this.userResourceUrl);
  }

  findAllUsers(filter: UserFilter): Observable<UserPage> {
    return this.http.get<UserPage>(`${this.url}`, {
      params: <any>filter,
    });
  }

  findUsers(filter: UserFilter): Observable<UserPage> {
    return this.http.get<UserPage>(`${this.url}/search/q`, {
      params: <any>filter,
    });
  }

  findUser(username: string): Observable<UserModel> {
    return this.http.get<UserModel>(`${this.url}/${username}`);
  }

  validateUser(username: string): Observable<UserModel> {
    return this.http.put<UserModel>(`${this.url}/validate`, username);
  }

  rejectUser(username: string): Observable<UserModel> {
    return this.http.put<UserModel>(`${this.url}/reject`, username);
  }

  updateUser(signupRequestPayload: SignupRequestPayload): Observable<any> {
    return this.http.put(`${this.url}/update`, signupRequestPayload);
  }
}
