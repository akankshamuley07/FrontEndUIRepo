import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Users } from '../model/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }

  getAllUsers(): Observable<Users[]>{
    return this.http.get<Users[]>("http://localhost:8081/home/getUsersList");
  }
  updateUserStatus(users: Users):Observable<Users[]>{
    return this.http.put<Users[]>("http://localhost:8081/home/updateUserStatus",users);
  }
  register(users: Users):Observable<Object>{
    return this.http.post<Users[]>("http://localhost:8081/auth/register",users)
  }
  getNewUsers():Observable<Users[]>{
    return this.http.get<Users[]>("http://localhost:8081/home/getNewUsersList");
  }
  approveOrRejectAllUsers(status: string): Observable<any> {
     const params = new HttpParams().set('status', status); 
     return this.http.put("http://localhost:8081/home/approveOrRejectNewUsers", {}, { params }); }
}
