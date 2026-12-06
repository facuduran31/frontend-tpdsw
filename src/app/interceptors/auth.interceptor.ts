import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { DialogService } from '../services/dialog.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(
    private router: Router,
    private dialogService: DialogService,
  ) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const token = localStorage.getItem('token');
    const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

    return next.handle(authReq).pipe(
      catchError((error) => {
        const esLogin = req.url.includes('/api/login');
        if (error.status === 401 && !esLogin) {
          localStorage.removeItem('token');
          this.dialogService
            .alert('Su sesión ha expirado, por favor inicie sesión nuevamente.', 'Sesión expirada')
            .then(() => this.router.navigate(['']));
        }
        return throwError(() => error);
      }),
    );
  }
}
