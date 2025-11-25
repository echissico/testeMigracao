import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { BehaviorSubject, Observable } from 'rxjs';
import { ClientService } from './client.service';
import {
  AuthenticationResponse,
  Menu,
  SigninRequestPayload,
  SignupRequestPayload,
} from './security.model';
import { SignupModel } from './sign-up/signup.model';
import { AdminSignupModel } from './admin-sign-up/admin-signup.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly oAuthClientId = 'c2VzcGUtZnJvbnQtd2ViOnNlc3BlLWZyb250LXdlYjIwMjQ=';

  jwtService: JwtHelperService = new JwtHelperService();

  private readonly authResourceUrl = '/users';
  private readonly ebauAuthResourceUrl = '/authws';
  private readonly url: string;

  private loggedIn = new BehaviorSubject<boolean>(false);

  // private principal = new BehaviorSubject<AuthenticationResponse>(null);
  private principal: any;

  constructor(
    private config: ClientService,
    private http: HttpClient,
    private router: Router
  ) {
    this.url = this.config.url(this.ebauAuthResourceUrl);
    this.principal = null;
  }

  signup(signupRequestPayload: SignupRequestPayload): Observable<any> {
    return this.http.post(`${this.url}/signup`, signupRequestPayload);
  }

  recover(nuit: string): Observable<any> {
    return this.http.get(`${this.url}/users/recoverPassword/${nuit}`);
  }
  citizenSignup(signupRequestPayload: SignupModel): Observable<any> {
    //return this.http.post(`${this.url}/users/create-external`, payload);
    return this.http.post(`${this.url}/users/create-external`, signupRequestPayload);
  }

  adminSignup(signupRequestPayload: AdminSignupModel): Observable<any> {
    //return this.http.post(`${this.url}/users/create-external`, payload);
    return this.http.post(`${this.url}/users/create-internal`, signupRequestPayload);
  }

  userUpdate(signupRequestPayload: AdminSignupModel): Observable<any> {
    return this.http.put(`${this.url}/users/update`, signupRequestPayload);
  }

  getUserByNuit(nuit: number): Observable<AdminSignupModel> {
    return this.http.get<AdminSignupModel>(`${this.url}/users/nuit/${nuit}`);
  }

  addRepresentative(signupRequestPayload: SignupRequestPayload){
    return null;
  }

  login(signinRequestPayload: SigninRequestPayload): Observable<any> {
    const payload = new HttpParams()
    .set('username', signinRequestPayload.username)
    .set('password', signinRequestPayload.password)
    .set('grant_type', 'password').toString();
    return this.http.post(`${this.url}/oauth/token`, payload);
  }

  changePassword(signinRequestPayload: SigninRequestPayload): Observable<any> {
    return this.http.post(`${this.url}/change-password`, signinRequestPayload);
  }

//   changeUserPassword(nuit: string, newPassword: string): Observable<any> {
//     return this.http.post(`${this.url}/users/changePassword/${nuit}`, { newPassword });
// }

changeUserPassword(nuit: string, newPassword: string): Observable<any> {
  console.log('Chegou')
  return this.http.get(`${this.url}/users/changePassword/${nuit}/${newPassword}`);
}

  getPrincipal() {
    this.principal = JSON.parse(sessionStorage.getItem('sespeCli'));
    return this.principal;
  }

  setPrincipal(loginDTO: any) {
    sessionStorage.setItem('sespeCli', JSON.stringify(loginDTO));
    this.loggedIn.next(true);
  }

  get isAuthenticated() {

    if (
      this.principal != null &&
      !this.jwtService.isTokenExpired(this.principal.access_token)
    ) {
      this.loggedIn.next(true);
    } else {
      this.loggedIn.next(false);
      sessionStorage.removeItem('sespeCli');
    }

    return this.loggedIn.asObservable();
  }

  logout() {
    sessionStorage.removeItem('sespeCli');
    this.setPrincipal(null);
    this.loggedIn.next(false);
    this.router.navigate(['/']);
  }

  logoutLogin() {
    sessionStorage.removeItem('sespeCli');
    this.setPrincipal(null);
    this.loggedIn.next(false);
    this.router.navigate(['/login']);
  }

  isUserOfRole(role: string) {
    return this.isAuthenticated && sessionStorage.getItem('role') == role;
  }

  isAdmin() {
    return this.getPrincipal().role == 'ADMIN';
  }

  isExternalUser() {
    return this.isUserOfRole('EXTERNAL_USER');
  }

  isInternalUser() {
    return this.isUserOfRole('INTERNAL_USER');
  }

  public clientId(): string {
    return `${this.oAuthClientId}`;
  }

}
