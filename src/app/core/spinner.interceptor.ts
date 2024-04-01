import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpResponse,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { SpinnerService } from '../shared/spinner/spinner.service';

@Injectable()
export class SpinnerInterceptor implements HttpInterceptor {

  constructor(private spinnerService: SpinnerService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this.spinnerService.requestSarted();
    // return next.handle(request);
    return this.handler(next, request)
  }

  handler(next, request) {
    return next.handle(request)
    .pipe(
        tap(
            (event) => {
                if(event instanceof HttpResponse) {
                    this.spinnerService.requestEnded();
                }
            },
            (error: HttpErrorResponse) => {
                this.spinnerService.requestEnded();
                throw error;
            },
            () => {
                this.spinnerService.requestEnded();
            }
        )
    )
}
}
