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

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly oAuthClientId = 'cHBzLXdlYjpwcHMtd2ViMjAyMQ==';

  jwtService: JwtHelperService = new JwtHelperService();

  private readonly authResourceUrl = '/users';
  private readonly ebauAuthResourceUrl = '/authws';
  private readonly url: string;

  private loggedIn = new BehaviorSubject<boolean>(false);

  // private principal = new BehaviorSubject<AuthenticationResponse>(null);
  private principal: AuthenticationResponse;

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

  addRepresentative(
    signupRequestPayload: SignupRequestPayload
  ): Observable<any> {
    return this.http.post(
      `${this.url}/add-representative`,
      signupRequestPayload
    );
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

  getPrincipal() {
    this.principal = JSON.parse(sessionStorage.getItem('pcpp'));
    return this.principal;
  }

  setPrincipal(loginDTO: any) {
    sessionStorage.setItem('pcpp', JSON.stringify(loginDTO));
    this.loggedIn.next(true);
    this.setPrincipal(loginDTO);
  }

  get isAuthenticated() {

    if (
      this.principal != null &&
      !this.jwtService.isTokenExpired(this.principal.token)
    ) {
      this.loggedIn.next(true);
    } else {
      this.loggedIn.next(false);
      sessionStorage.removeItem('pcpp');
    }

    return this.loggedIn.asObservable();
  }

  logout() {
    sessionStorage.removeItem('pcpp');
    this.setPrincipal(null);
    this.loggedIn.next(false);
    this.router.navigate(['/']);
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
