import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  isLoggedIn(): boolean {
    return localStorage.getItem('user_logged_in') === 'true';
  }
  login() {
    localStorage.setItem('user_logged_in', 'true');
  }
  logout() {
    localStorage.removeItem('user_logged_in');
  }
}