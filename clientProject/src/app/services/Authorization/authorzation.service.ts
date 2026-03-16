import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../../models/user';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { tokenResponse } from '../../models/token';
import {jwtDecode} from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthorzationService {

 private baseUrl = 'https://localhost:7230/api';
 constructor(private http: HttpClient) { }
 register(userData: User) {
   return this.http.post(`${this.baseUrl}/User/AddUser`, userData);
 }
 login(credentials: any): Observable<tokenResponse> {
  return this.http.post(`${this.baseUrl}/User/Login`, credentials).pipe(
    tap((response: any) => {
      console.log('Server Response:', response);
      if (response && response.token) {
        const decodedToken: any = jwtDecode(response.token);
        const role = decodedToken.role;
        console.log('Decoded Token:', decodedToken);
        localStorage.setItem('token', response.token);
        localStorage.setItem('userName', response.user.firstName);
        localStorage.setItem('userRole', role);
      }
    })
  );
}
}
