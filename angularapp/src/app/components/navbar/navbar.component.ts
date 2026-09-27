import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

// top bar, shows different links for logged out / admin / user (day 34)
@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  showLogoutPopup: boolean = false;
  isLoggedIn: boolean = false;
  userRole: string | null = null;
  userName: string | null = null;

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    // whenever login / logout happens, AuthService pushes a new value and this runs again
    this.authService.isAuthenticated$.subscribe((status) => {
      this.isLoggedIn = status;
      this.userRole = localStorage.getItem('userRole');
      this.userName = localStorage.getItem('username');
    });
  }

  logout(): void {
    this.authService.logout();
    this.showLogoutPopup = false;
    this.router.navigate(['/login']);
  }
}
