import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

// runs BEFORE a protected page opens, returns true = go in, false = stop
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) { }

  canActivate(route: ActivatedRouteSnapshot): boolean {
    // step 1 -> not logged in at all? go to login
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return false;
    }

    // step 2 -> first part of the url tells us the page type: "admin/..." or "user/..."
    const routeType = route.url[0].path;

    // admin page but you're not an admin
    if (routeType === 'admin' && !this.authService.isAdmin()) {
      this.router.navigate(['/error']);
      return false;
    }

    // user page but you're not a user
    if (routeType === 'user' && !this.authService.isCustomer()) {
      this.router.navigate(['/error']);
      return false;
    }

    return true;
  }
}
