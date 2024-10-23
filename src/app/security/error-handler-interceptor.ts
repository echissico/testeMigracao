import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpRequest,
  HttpHandler,
  HttpInterceptor,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AlertService } from '../shared/components/alert/alert.service';
import { NotificationService } from './notification.service';
import { AuthService } from './auth.service';

@Injectable()
export class ErrorHandlerInterceptor implements HttpInterceptor {
  constructor(
    private alertService: AlertService,
    private auth: AuthService,
    private notifier: NotificationService
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let message =
          'Ocorreu um erro inesperado. Contacte o administrador';
          message = ""
        if (error.error && error.status > 0 && error.status < 500) {
          message = error.error['prettyMessage']
            ? error.error['prettyMessage']
            : error.message;
        }
        if(error.statusText == "Unauthorized"){
          this.auth.logoutLogin()
          this.notifier.notify("Sessão Expirada");
        }

        this.notifier.notify(message);
        return throwError(error);
      })
    );
  }
}
