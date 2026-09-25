import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { User } from '../models/user.model';
import { Login } from '../models/login.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  public baseUrl = environment.apiUrl;

  // navbar listens to isAuthenticated$ so it updates right after login / logout
  currentUser = new BehaviorSubject<string | null>(localStorage.getItem('username'));
  isAuthenticated$ = new BehaviorSubject<boolean>(localStorage.getItem('jwtToken') !== null);
  userRole$ = new BehaviorSubject<string | null>(localStorage.getItem('userRole'));
  userId$ = new BehaviorSubject<string | null>(localStorage.getItem('userId'));

  constructor(private http: HttpClient) { }

  register(user: User): Observable<User> {
    return this.http.post<User>(this.baseUrl + '/user/register', user);
  }

  // backend sends back { userId, username, userRole, jwtToken }
  login(login: Login): Observable<any> {
    return this.http.post<any>(this.baseUrl + '/user/login', login).pipe(
      tap((res) => {
        localStorage.setItem('jwtToken', res.jwtToken);
        localStorage.setItem('userId', String(res.userId));
        localStorage.setItem('username', res.username);
        localStorage.setItem('userRole', res.userRole);
        this.currentUser.next(res.username);
        this.isAuthenticated$.next(true);
        this.userRole$.next(res.userRole);
        this.userId$.next(String(res.userId));
      })
    );
  }

  logout(): void {
    localStorage.clear();
    this.currentUser.next(null);
    this.isAuthenticated$.next(false);
    this.userRole$.next(null);
    this.userId$.next(null);
  }

  // logged in = we have a jwt token
  isAuthenticated(): boolean {
    return localStorage.getItem('jwtToken') !== null;
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated();
  }

  isAdmin(): boolean {
    return localStorage.getItem('userRole') === 'ADMIN';
  }

  isCustomer(): boolean {
    return localStorage.getItem('userRole') === 'USER';
  }

  getCustomerName(): string | null {
    return localStorage.getItem('username');
  }
}
