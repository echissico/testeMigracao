
import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpHeaders,
} from '@angular/common/http';

import { AuthService } from '../auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    // Verifica se a requisição tem o cabeçalho 'Skip-Interceptor'
    if (req.headers.has('Skip-Interceptor')) {
      const clonedRequest = req.clone({ headers: req.headers.delete('Skip-Interceptor') });
      return next.handle(clonedRequest);
    }

    // Bypass para o endpoint específico
    if (req.url.endsWith('/authws/users/recoverPassword/{nuit}')) {
      const clonedRequest = req.clone(); // Pode incluir lógica adicional, se necessário
      return next.handle(clonedRequest);
    }

    let token = this.auth.getPrincipal()?.access_token;
    if (token) {
      const cloneReq = req.clone({
        headers: req.headers.set('Authorization', `Bearer ${token}`),
      });
      return next.handle(cloneReq);
    }

    if (req.url.endsWith('authws/users/create-external')) {
      const cloneReq = req.clone({
        headers: req.headers.set('Content-Type', 'application/json'),
      });
      return next.handle(cloneReq);
    }

    req = req.clone({
      setHeaders: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Basic ${this.auth.clientId()}`,
      },
    });

    return next.handle(req);
  }
}











// import { Injectable } from '@angular/core';
// import {
//   HttpInterceptor,
//   HttpRequest,
//   HttpHandler,
//   HttpHeaders,
// } from '@angular/common/http';

// import { AuthService } from '../auth.service';

// @Injectable()
// export class AuthInterceptor implements HttpInterceptor {

//   constructor(private auth: AuthService) {}

//   intercept(req: HttpRequest<any>, next: HttpHandler) {

//     if (req.headers.has('Skip-Interceptor')) {
//       const clonedRequest = req.clone({ headers: req.headers.delete('Skip-Interceptor') });
//       return next.handle(clonedRequest);
//     }

//     let token = this.auth.getPrincipal()?.access_token;
//     if (token) {
//       const cloneReq = req.clone({
//         headers: req.headers.set('Authorization', `Bearer ${token}`),
//       });
//       return next.handle(cloneReq);
//     }

//     if(req.url.endsWith('authws/users/create-external')){
//       const cloneReq = req.clone({
//         headers: req.headers.set('Content-Type', 'application/json'),
//       });
//       return next.handle(cloneReq);
//     }

//     req = req.clone({
//       setHeaders: {
//         'Content-Type': 'application/x-www-form-urlencoded',
//         'Authorization': `Basic ${this.auth.clientId()}`
//       }
//     });

//     return next.handle(req);
//   }
// }
