import { HttpClient,HttpParams  } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Plans } from '../model/plans';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class PlansService {

  constructor(private http:HttpClient) {}

  getAllplans(): Observable<Plans[]>{
    return this.http.get<Plans[]>("http://localhost:8081/auth/plans");
  }

  getNewPlanStatus(userId:number): Observable<Plans[]> {
    let params = new HttpParams()
      .set('userId', userId)
    return this.http.get<Plans[]>(`http://localhost:8081/auth/exclude`,{ params });
  }

  getNewPlans(userId:number):Observable<Plans[]>{
    return this.http.get<Plans[]>(`http://localhost:8081/auth/unsubscribedPlans/${userId}`);
  }

  addPlan(plans: Plans):Observable<Object>{
    return this.http.post<Plans[]>("http://localhost:8081/home/addPlan",plans)
  }

  updatePlan(planId: number, plans:Plans):Observable<Plans[]>{
    return this.http.put<Plans[]>(`http://localhost:8081/home/updatePlan/${planId}`,plans);
  }
  deletePlan(planId: number): Observable<void> {
    return this.http.put<void>(`http://localhost:8081/home/deletePlan/${planId}`, {});
  }

}
