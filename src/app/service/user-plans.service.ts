import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { UserPlans } from '../model/user-plans';

@Injectable({
  providedIn: 'root'
})
export class UserPlansService {

  constructor(private http:HttpClient) { }

  subscribe(userPlans: any):Observable<Object>{
    return this.http.post<any>("http://localhost:8081/auth/subscribe",userPlans)
  }

  getPendingPlans():Observable<UserPlans[]>{
    return this.http.get<UserPlans[]>("http://localhost:8081/home/pendingSubscribed");
  }

  getUserPlansByUserId(userId: number): Observable<UserPlans[]> {
    return this.http.get<UserPlans[]>(`http://localhost:8081/auth/userPlans/${userId}`);
  }

  getExistingPlans(isSubscribed:boolean,userId:number):Observable<UserPlans[]>{
    return this.http.get<UserPlans[]>(`http://localhost:8081/auth/subscribedPlans/${isSubscribed},${userId}`);
  }
  unsubscribe(userPlanId: number): Observable<UserPlans> {
    return this.http.put<UserPlans>(`http://localhost:8081/auth/unSubscribe/${userPlanId}`, {});
  }

  updatePlanStatus(userPlanId: number, planStatus: string, isSubscribed: boolean): Observable<UserPlans> {
    let params = new HttpParams()
      .set('planStatus', planStatus)
      .set('isSubscribed', isSubscribed.toString());

    return this.http.put<UserPlans>(`http://localhost:8081/home/updatePlanStatus/${userPlanId}`,null, { params });
  }
}
