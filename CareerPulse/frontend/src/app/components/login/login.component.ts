import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="d-flex align-items-center justify-content-center" style="min-height: calc(100vh - 120px)">
      <div class="login-card p-4 p-md-5">
        <div class="text-center mb-4">
          <div class="icon-box mx-auto mb-3 shadow-sm">
            <img src="assets/logo.png" style="width:100%;height:100%;border-radius:8px;object-fit:cover;">
          </div>
          <h2 class="fw-bold text-dark mb-1">Welcome Back</h2>
          <p class="text-secondary small">Sign in to your account</p>
        </div>

        <form (ngSubmit)="onSubmit()">
          <div class="mb-3">
            <label class="form-label small fw-bold text-secondary">Email Address</label>
            <input type="email" class="form-control" [(ngModel)]="email" name="email" #emailInput="ngModel" placeholder="you@example.com" required pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$">
            <div *ngIf="emailInput.invalid && (emailInput.dirty || emailInput.touched)" class="text-danger small mt-1">
              Please enter a valid email address.
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label small fw-bold text-secondary">Password</label>
            <div class="position-relative">
              <input [type]="showPassword ? 'text' : 'password'" class="form-control pe-5" [(ngModel)]="password" name="password" placeholder="Enter your password" required>
              <button class="position-absolute end-0 top-50 translate-middle-y btn btn-link text-secondary text-decoration-none shadow-none border-0 px-3" type="button" (click)="showPassword = !showPassword">
                <i class="fa" [class.fa-eye]="!showPassword" [class.fa-eye-slash]="showPassword"></i>
              </button>
            </div>
          </div>

          <div class="d-flex justify-content-between align-items-center mb-4">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="remember">
              <label class="form-check-label small" for="remember">Remember me</label>
            </div>
            <a href="#" class="small text-decoration-none">Forgot password?</a>
          </div>

          <button type="submit" class="btn btn-primary btn-gradient w-100 py-3 fw-bold mb-4 shadow-sm">
       Sign In
          </button>
          
          <p class="text-center text-secondary small mb-0">Don't have an account? <a routerLink="/register" class="fw-bold text-decoration-underline">Register here</a></p>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-card { background: #ffffff; border-radius: 16px; width: 100%; max-width: 440px; border: 1px solid #e2e8f0; }
    .icon-box { width: 48px; height: 48px; border-radius: 10px; background: #0d1b2a; display: flex; align-items: center; justify-content: center; }
    .text-purple { color: #5c4df2; }
    .input-group-text { color: #64748b; border-color: #e2e8f0; font-size: 0.95rem; }
    .form-control { border-color: #e2e8f0; font-size: 0.95rem; color: #1e293b; padding-top: 12px; padding-bottom: 12px; }
    .form-control::placeholder { color: #94a3b8; }
    .btn-gradient { background: linear-gradient(135deg, #667eea, #764ba2); border: none; font-size: 1.05rem; }
    .btn-gradient:hover { opacity: 0.95; }
  `]
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  returnUrl = '';
  showPassword = false;

  constructor(private authService: AuthService, private router: Router, private route: ActivatedRoute, private dataService: DataService) {}

  ngOnInit() {
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  onSubmit() {
    this.dataService.login({ email: this.email, password: this.password }).subscribe({
      next: (res: any) => {
        this.authService.login();
        if (this.returnUrl && this.returnUrl.startsWith('http')) {
          window.open(this.returnUrl, '_blank');
          this.router.navigate(['/']);
        } else {
          this.router.navigate([this.returnUrl]);
        }
      },
      error: (err: any) => {
        alert(err.error?.message || 'Login failed!');
      }
    });
  }
}
