import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private http: HttpClient) { }

  onLogin(obj:any): Observable<any>{
    return this.http.post("http://localhost:8081/auth/login",obj);
  }

  getUserRole(): Observable<any> {
    return this.http.get("http://localhost:8081/auth/user-role");
  }

  logout(): void {
    // Clear user authentication data (e.g., tokens)
    localStorage.removeItem('tokenString'); // If you store the token in local storage
    sessionStorage.removeItem('userNameString'); // If you store the token in session storage

    // Clear any other user-related data if necessary
    localStorage.removeItem('userNameString');
    sessionStorage.removeItem('userNameString');

    // Optionally, you can clear all storage data
    // localStorage.clear();
    // sessionStorage.clear();
  }
  
}
