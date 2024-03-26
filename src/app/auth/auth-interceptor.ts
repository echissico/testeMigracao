import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
} from '@angular/common/http';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler) {
    if (this.authService.isAuthenticated()) {
      let principal = this.authService.getPrincipal();
      const cloneReq = request.clone({
        headers: request.headers.set(
          'Authorization',
          `Bearer ${principal.accessToken}`
        ),
      });
      return next.handle(cloneReq);
    }
    return next.handle(request);
  }
}
