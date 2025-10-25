import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RegisterRequest } from '../../models/user.model';

// Angular Material Imports
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatGridListModule
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  usernameChecking = false;
  emailChecking = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    
    // Jika sudah login, redirect ke dashboard
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  initForm(): void {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      firstName: ['', [Validators.required, Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.maxLength(50)]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
    } else {
      if (confirmPassword?.errors?.['passwordMismatch']) {
        delete confirmPassword.errors['passwordMismatch'];
        if (Object.keys(confirmPassword.errors).length === 0) {
          confirmPassword.setErrors(null);
        }
      }
    }
    
    return null;
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      const registerRequest: RegisterRequest = {
        username: this.registerForm.value.username,
        email: this.registerForm.value.email,
        password: this.registerForm.value.password,
        firstName: this.registerForm.value.firstName,
        lastName: this.registerForm.value.lastName
      };

      this.authService.register(registerRequest).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.successMessage = response.message || 'Registrasi berhasil!';
          console.log('Register berhasil:', response);
          
          // Redirect ke login setelah 2 detik
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Register error:', error);
          this.errorMessage = error.error?.error || 'Terjadi kesalahan saat registrasi';
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  checkUsernameAvailability(): void {
    const username = this.registerForm.get('username')?.value;
    if (username && username.length >= 3) {
      this.usernameChecking = true;
      this.authService.checkUsernameAvailability(username).subscribe({
        next: (response) => {
          this.usernameChecking = false;
          if (!response.available) {
            this.registerForm.get('username')?.setErrors({ usernameTaken: true });
          }
        },
        error: (error) => {
          this.usernameChecking = false;
          console.error('Username check error:', error);
        }
      });
    }
  }

  checkEmailAvailability(): void {
    const email = this.registerForm.get('email')?.value;
    if (email && this.registerForm.get('email')?.valid) {
      this.emailChecking = true;
      this.authService.checkEmailAvailability(email).subscribe({
        next: (response) => {
          this.emailChecking = false;
          if (!response.available) {
            this.registerForm.get('email')?.setErrors({ emailTaken: true });
          }
        },
        error: (error) => {
          this.emailChecking = false;
          console.error('Email check error:', error);
        }
      });
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.registerForm.controls).forEach(key => {
      const control = this.registerForm.get(key);
      control?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.registerForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return 'Field ini wajib diisi';
      }
      if (field.errors['minlength']) {
        if (fieldName === 'username') return 'Username minimal 3 karakter';
        if (fieldName === 'password') return 'Password minimal 6 karakter';
      }
      if (field.errors['maxlength']) {
        return 'Maksimal 50 karakter';
      }
      if (field.errors['email']) {
        return 'Format email tidak valid';
      }
      if (field.errors['passwordMismatch']) {
        return 'Password tidak sama';
      }
      if (field.errors['usernameTaken']) {
        return 'Username sudah digunakan';
      }
      if (field.errors['emailTaken']) {
        return 'Email sudah digunakan';
      }
    }
    return '';
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
