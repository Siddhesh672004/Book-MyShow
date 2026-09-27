import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Login } from '../../models/login.model';
import { AuthService } from '../../services/auth.service';

// login page (template driven form)
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginData: Login = new Login();
  errorMessage: string = '';
  isSaving: boolean = false;
  showPassword: boolean = false;   // Show / Hide button on the password box
  sessionExpired: boolean = false; // true when the interceptor sent us here because the token got old

  constructor(private authService: AuthService, private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {
    // url looks like /login?expired=true
    this.sessionExpired = this.route.snapshot.queryParamMap.get('expired') === 'true';
  }

  login(): void {
    // empty fields -> the red messages show up, no api call
    if (!this.loginData.email || !this.loginData.password) {
      return;
    }
    this.isSaving = true;
    this.authService.login(this.loginData).subscribe({
      next: () => {
        this.isSaving = false;
        this.errorMessage = '';
        // send each role to its own home page
        if (this.authService.isAdmin()) {
          this.router.navigate(['/admin/view/Movies']);
        } else {
          this.router.navigate(['/user/view/Movies']);
        }
      },
      error: (err) => {
        this.isSaving = false;
        this.errorMessage = err.error?.message || 'Invalid email or password';
      }
    });
  }
}
