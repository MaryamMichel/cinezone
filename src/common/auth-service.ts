import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { User } from '../model/user.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  user: User | null = null;
  constructor( private http: HttpClient){}
  private baseUrl = "http://localhost:3000";

  refreshProfile(): void {
    this.http.get<User>(`${this.baseUrl}/profile`, { withCredentials: true }).subscribe({
      next: (u) => {
        this.user = u;
      },
      error: () => {
        this.user = null;
      },
    });
  }
  
  register(name: string, email: string, password: string): Observable<User> {

    return this.http.post<User>(`${this.baseUrl}/users`, 
      {
        name: name,
        email: email,
        password: password
     },
      { withCredentials: true });
  }

  login( email: string, password: string ): Observable<User> {
     return this.http.post<User>(`${this.baseUrl}/login`, 
      {
        email: email,
        password: password
     },
     { withCredentials: true}
    ).pipe(
      tap({
        next: (u) => {
          this.user = u;
        },
        error: () => {
          this.user = null;
        }
      })
    )
  }

  logout(): Observable<void> {
    return this.http.get<void>(`${this.baseUrl}/logout`,  { withCredentials: true}).pipe(
      tap({
        next: () => {
          this.user = null;
        },
      })
    );
  }

  profile():Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/profile`, { withCredentials: true});
  }

}
