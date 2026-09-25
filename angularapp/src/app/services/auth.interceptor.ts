import { Injectable, Injector } from '@angular/core';
import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

// adds "Authorization: Bearer <token>" to every request we send to the backend
// and if the backend doesn't accept the token anymore (it expires after 10 hours) -> logout + login page
@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  // Injector instead of AuthService in the constructor, because AuthService uses HttpClient
  // and HttpClient uses this interceptor -> angular would go round in a loop
  constructor(private injector: Injector, private router: Router) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = localStorage.getItem('jwtToken');
    if (token) {
      req = req.clone({
        setHeaders: { Authorization: 'Bearer ' + token }
      }); 
    } 
    return next.handle(req).pipe(
      catchError((err: HttpErrorResponse) => {
        // we sent a token but got 401 / 403 back -> token is old or broken (wrong password at login is not this case)
        if (token && (err.status === 401 || err.status === 403) && !req.url.includes('/user/login')) {
          this.injector.get(AuthService).logout();
          this.router.navigate(['/login'], { queryParams: { expired: 'true' } });
        }
        return throwError(() => err);
      })
    );
  }
}
