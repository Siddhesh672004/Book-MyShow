import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';

// sign up page (day 36)
@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {

  user: User = new User();
  confirmPassword: string = '';
  errorMessage: string = '';
  showModal: boolean = false;
  isSaving: boolean = false;
  showPassword: boolean = false;   // Show / Hide button on the password box

  constructor(private authService: AuthService, private router: Router) { }

  register(): void {
    // the button is disabled anyway, this is just a double check
    if (!this.user.username || !this.user.email || !this.user.password ||
        !this.confirmPassword || !this.user.mobileNumber || !this.user.userRole) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }
    if (this.user.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    this.isSaving = true;
    this.authService.register(this.user).subscribe({
      next: () => {
        this.isSaving = false;
        this.errorMessage = '';
        this.showModal = true;
      },
      error: (err) => {
        this.isSaving = false;
        // backend tells us exactly what's wrong, e.g. "Username is already taken"
        this.errorMessage = err.error?.message || 'Registration failed. Please try again.';
      }
    });
  }

  // OK on the popup -> go login
  closeModal(): void {
    this.showModal = false;
    this.router.navigate(['/login']);
  }
}
