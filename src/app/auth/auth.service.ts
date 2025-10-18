import { Injectable } from '@angular/core';
import {
  Auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from '@angular/fire/auth';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private auth: Auth, private router: Router) {}

  register(email: string, password: string) {
    return createUserWithEmailAndPassword(this.auth, email, password)
      .then(() => this.router.navigate(['/chat']))
      .catch((err) => alert(err.message));
  }

  login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password)
      .then(() => this.router.navigate(['/chat']))
      .catch((err) => alert(err.message));
  }

  logout() {
    return signOut(this.auth).then(() => this.router.navigate(['/login']));
  }
}
