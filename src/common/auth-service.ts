import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../model/user.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor( private http: HttpClient){}
  private baseUrl = "http://localhost:3000"

  register(user: User): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}/users`, user)
  }
}
