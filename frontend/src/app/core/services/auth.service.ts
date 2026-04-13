import { Injectable, inject } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { LOGIN_USER, SIGNUP_USER } from '../graphql/mutations';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apollo = inject(Apollo);
  private router = inject(Router);
  
  private authStatusSub = new BehaviorSubject<boolean>(this.hasToken());

  get authStatus$(): Observable<boolean> {
    return this.authStatusSub.asObservable();
  }

  get isAuthenticated(): boolean {
    return this.hasToken();
  }

  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }

  login(email: string, password: string): Observable<string> {
    return this.apollo.mutate({
      mutation: LOGIN_USER,
      variables: { input: { email, password } }
    }).pipe(
      map((res: any) => {
        const token = res.data.login.token;
        if (token) {
          localStorage.setItem('token', token);
          this.authStatusSub.next(true);
        }
        return token;
      })
    );
  }

  signup(username: string, email: string, password: string): Observable<any> {
    return this.apollo.mutate({
      mutation: SIGNUP_USER,
      variables: { input: { username, email, password } }
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.authStatusSub.next(false);
    this.router.navigate(['/login']);
  }
}
