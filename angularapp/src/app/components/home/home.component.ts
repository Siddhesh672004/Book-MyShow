import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';

// landing page, the buttons change depending on who is logged in
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  isLoggedIn: boolean = false;
  isAdmin: boolean = false;
  currentYear: number = new Date().getFullYear();   // for the © line in the footer

  constructor(private authService: AuthService) { }

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.isAdmin = this.authService.isAdmin();
  }

  // footer links -> smooth scroll to a section of this page (id="faq", id="how-it-works"...)
  scrollToSection(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
