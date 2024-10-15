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

@Injectable()
export class ErrorHandlerInterceptor implements HttpInterceptor {
  constructor(
    private alertService: AlertService,
    private notifier: NotificationService
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let message =
          'Ocorreu um erro inesperado. Contacte o administrador do portal';
        if (error.error && error.status > 0 && error.status < 500) {
          message = error.error['prettyMessage']
            ? error.error['prettyMessage']
            : error.message;
        }
        this.notifier.notify(message);
        return throwError(error);
      })
    );
  }
}
