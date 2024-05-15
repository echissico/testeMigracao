import { Router } from '@angular/router';
import { ConfigService } from './../core/config.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { LoginRequestDTO, Principal, UserModel } from '../user/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly authResourceUrl = '/auth';
  private readonly url: string;

  jwtService: JwtHelperService = new JwtHelperService();

  constructor(
    private config: ConfigService,
    private http: HttpClient,
    private router: Router
  ) {
    this.url = this.config.getUrl(this.authResourceUrl);
  }

  login(dto: LoginRequestDTO): Observable<any> {
    const headers =  {
        headers : new HttpHeaders({"Content-Type": "application/x-www-form-urlencoded"}),
        observe: 'response'
    }
    return this.http.post(`${this.url}/login`, dto,);
  }

  isAuthenticated() {
    let principal = JSON.parse(localStorage.getItem('principal'));

    if (principal != null) {
      return !this.jwtService.isTokenExpired(principal.accessToken);
    }
    return false;
  }

  updateLocalStorage(user: UserModel) {
    const principal = {
      name: user.name,
      username: user.username,
      roleCode: user.roleCode,
      roleDescription: user.roleDescription,
      accessLevel: user.accessLevel,
      provinceId: user.provinceId,
      accessToken: user.accessToken,
      profile: user.profile,
      organicUnit: user.organicUnit,
    } as Principal;
    localStorage.setItem('principal', JSON.stringify(principal));
  }

  getPrincipal(): Principal {
    if (this.isAuthenticated()) {
      return JSON.parse(localStorage.getItem('principal'));
    }
    return null;
  }

  logout() {
    localStorage.removeItem('principal');
    this.router.navigate(['/']);
  }
}
