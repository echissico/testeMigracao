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
import { UtilsService } from '../shared/services/utils.service';

@Injectable()
export class ErrorHandlerInterceptor implements HttpInterceptor {
  constructor(
    private alertService: AlertService,
    private auth: AuthService,
    private notifier: UtilsService
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let message: string | null = null;
        //let message = 'Ocorreu um erro inesperado. Contacte o administrador.';

        console.error('[Interceptor]', error); // log técnico para debug

        if (error.status === 401 || error.statusText === 'Unauthorized') {
          this.auth.logoutLogin();
          this.notifier.showError(
            error?.error?.error_description ||
              'Sessão expirada. Faça login novamente.'
          );
        } else if (error.status >= 400 && error.status < 500) {
          try {
            if (error.error instanceof ArrayBuffer) {
              const decoded = new TextDecoder().decode(error.error);
              const json = JSON.parse(decoded);
              message = json?.error || json?.message || message;
            } else {
              message =
                error?.error?.rawMessage ||
                error?.error?.prettyMessage ||
                error?.error?.message ||
                error?.error?.error_description ||
                message;
            }
          } catch {
            message = 'Erro ao processar resposta do servidor.';
          }

          this.notifier.showError(message);
        } else if (error.status >= 500) {
          try {
            if (Array.isArray(error?.error)) {
              const htmlMessage = error.error
                .map((msg: string) => `&#8226; ${msg}`)
                .join('<br>');
              this.notifier.showError(htmlMessage);
            } else if (error.error instanceof ArrayBuffer) {
              const decoded = new TextDecoder().decode(error.error);
              const json = JSON.parse(decoded);
              this.notifier.showError(
                json?.error || 'Erro interno no servidor.'
              );
            } else {
              this.notifier.showError(
                error?.error?.message || 'Erro interno no servidor.'
              );
            }
          } catch {
            this.notifier.showError(
              'Erro interno inesperado. Contate o suporte.'
            );
          }
        }

        // 🧯 Outros cenários
        else {
          this.notifier.showError(message);
        }

        return throwError(error);
      })
    );
  }
}
