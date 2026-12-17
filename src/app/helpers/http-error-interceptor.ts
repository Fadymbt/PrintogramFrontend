import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { AuthenticationService } from '../service/authentication-service.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private authenticationService: AuthenticationService) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((err) => {
        // A 401 from login or change password means a wrong password, not an expired session
        const isPasswordCheck = /\/user\/(login|changePassword)$/.test(request.url);
        if (err.status === 401 && !isPasswordCheck) {
          // auto logout if the session is no longer valid
          this.authenticationService.logout();
          location.reload();
        }

        const error = err.error?.message || err.statusText;
        return throwError(() => error);
      })
    );
  }
}
