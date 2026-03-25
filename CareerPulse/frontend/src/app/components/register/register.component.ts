import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="d-flex align-items-center justify-content-center" style="min-height: calc(100vh - 120px)">
      <div class="register-card p-4 p-md-5">
        <div class="text-center mb-4">
          <div class="icon-box mx-auto mb-3 shadow-sm">
            <img src="assets/logo.png" style="width:100%;height:100%;border-radius:8px;object-fit:cover;">
          </div>
          <h2 class="fw-bold text-dark mb-1">Create Account</h2>
          <p class="text-secondary small">Join our smart job portal network</p>
        </div>

        <form (ngSubmit)="onSubmit()">
          <div class="mb-3">
            <label class="form-label small fw-bold text-secondary">Full Name</label>
            <input type="text" class="form-control" [(ngModel)]="name" name="name" #nameInput="ngModel" placeholder="John Doe" required minlength="3" pattern="^[a-zA-Z\\s]+$">
            <div *ngIf="nameInput.invalid && (nameInput.dirty || nameInput.touched)" class="text-danger small mt-1">
              Please enter a valid name (At least 3 letters, no numbers).
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label small fw-bold text-secondary">Email Address</label>
            <input type="email" class="form-control" [(ngModel)]="email" name="email" #emailInput="ngModel" placeholder="you@example.com" required pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$">
            <div *ngIf="emailInput.invalid && (emailInput.dirty || emailInput.touched)" class="text-danger small mt-1">
              Please enter a valid email address.
            </div>
            <div *ngIf="backendEmailError" class="text-danger small mt-1">
              This email is already registered!
            </div>
          </div>

          <div class="mb-4">
            <label class="form-label small fw-bold text-secondary">Password</label>
            <div class="position-relative">
              <input [type]="showPassword ? 'text' : 'password'" class="form-control pe-5" [(ngModel)]="password" name="password" #passInput="ngModel" placeholder="Create a password" required minlength="6">
              <button class="position-absolute end-0 top-50 translate-middle-y btn btn-link text-secondary text-decoration-none shadow-none border-0 px-3" type="button" (click)="showPassword = !showPassword">
                <i class="fa" [class.fa-eye]="!showPassword" [class.fa-eye-slash]="showPassword"></i>
              </button>
            </div>
            <div *ngIf="passInput.invalid && (passInput.dirty || passInput.touched)" class="text-danger small mt-1">
              Password must be at least 6 characters.
            </div>
          </div>

          <button type="submit" class="btn btn-primary btn-gradient w-100 py-3 fw-bold mb-4 shadow-sm">
            Register Now
          </button>
          
          <p class="text-center text-secondary small mb-0">Already have an account? <a routerLink="/login" class="fw-bold text-decoration-underline">Login here</a></p>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .register-card { background: #ffffff; border-radius: 16px; width: 100%; max-width: 440px; border: 1px solid #e2e8f0; }
    .icon-box { width: 48px; height: 48px; border-radius: 10px; background: #0d1b2a; display: flex; align-items: center; justify-content: center; }
    .text-purple { color: #5c4df2; }
    .input-group-text { color: #64748b; border-color: #e2e8f0; font-size: 0.95rem; }
    .form-control { border-color: #e2e8f0; font-size: 0.95rem; color: #1e293b; padding-top: 12px; padding-bottom: 12px; }
    .form-control::placeholder { color: #94a3b8; }
    .btn-gradient { background: linear-gradient(135deg, #667eea, #764ba2); border: none; font-size: 1.05rem; }
    .btn-gradient:hover { opacity: 0.95; }
  `]
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  showPassword = false;
  backendEmailError = false;

  constructor(private dataService: DataService, private router: Router) {}

  onSubmit() {
    this.backendEmailError = false;
    if (!this.name || !this.email || !this.password) return alert('Please fill all fields');
    
    const user = { name: this.name, email: this.email, password: this.password };
    this.dataService.register(user).subscribe({
      next: () => {
        alert('Registration successful! Please login.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        if (err.error?.message && err.error.message.includes('registered')) {
          this.backendEmailError = true;
        } else {
          alert(err.error?.message || 'Registration failed!');
        }
      }
    });
  }
}
