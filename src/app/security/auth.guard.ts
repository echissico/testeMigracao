import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  isLoggedIn: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ){}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): boolean | UrlTree {

      this.authService.isAuthenticated.subscribe((response) => {
        this.isLoggedIn = response;
      });

      console.log(state, "estado da rota");

      if (this.isLoggedIn) {
        return true;
      }

      state?.url?.startsWith('/cidadao') ?this.router.navigate(['/login-utente']) :this.router.navigate(['/login']);
      return false;
  }

}
