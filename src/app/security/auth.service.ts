import { HttpClient } from '@angular/common/http';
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
  jwtService: JwtHelperService = new JwtHelperService();

  private readonly authResourceUrl = '/users';
  private readonly url: string;

  private loggedIn = new BehaviorSubject<boolean>(false);

  // private principal = new BehaviorSubject<AuthenticationResponse>(null);
  private principal: AuthenticationResponse;

  constructor(
    private config: ClientService,
    private http: HttpClient,
    private router: Router
  ) {
    this.url = this.config.url(this.authResourceUrl);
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
    return this.http.post(`${this.url}/login`, signinRequestPayload);
  }

  changePassword(signinRequestPayload: SigninRequestPayload): Observable<any> {
    return this.http.post(`${this.url}/change-password`, signinRequestPayload);
  }

  onSuccessfulLogin(loginDTO: AuthenticationResponse) {
    // localStorage.setItem('name', loginDTO.name);
    // localStorage.setItem('username', loginDTO.username);
    // localStorage.setItem('token', loginDTO.token);
    // localStorage.setItem('role', loginDTO.role);
    sessionStorage.setItem('pcpp', JSON.stringify(loginDTO));
    this.loggedIn.next(true);
    this.setPrincipal(loginDTO);
  }

  // getPrincipal(): Observable<AuthenticationResponse> {
  //   // return this.principal.asObservable();
  //   return JSON.parse(localStorage.getItem('pcpp'));
  // }

  getPrincipal() {
    // return this.principal.asObservable();
    this.principal = JSON.parse(sessionStorage.getItem('pcpp'));
    return this.principal;
  }

  setPrincipal(p: AuthenticationResponse) {
    this.principal = p;
  }

  get isAuthenticated() {
    // let token = this.principal.asObservable(); //localStorage.getItem('token');

    if (
      this.principal != null &&
      !this.jwtService.isTokenExpired(this.principal.token)
    ) {
      this.loggedIn.next(true);
    } else {
      this.loggedIn.next(false);
      sessionStorage.removeItem('pcpp');
      // this.router.navigate(['/login']);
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
    // let role = '';
    // this.getPrincipal().subscribe((data) => {
    //   if (data) {
    //     role = data.role;
    //   }
    // });
    return this.getPrincipal().role == 'ADMIN';
  }

  isExternalUser() {
    return this.isUserOfRole('EXTERNAL_USER');
  }

  isInternalUser() {
    return this.isUserOfRole('INTERNAL_USER');
  }
}
