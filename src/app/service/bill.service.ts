import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BillService {

  constructor(private http: HttpClient) { }

  generateBill(userPlanId: number) {
    return this.http.get(`http://localhost:8081/auth/generate/${userPlanId}`, { responseType: 'blob' });
  }

  usageDetails(userId: number){
    return this.http.get(`http://localhost:8081/auth/usageDetails/${userId}`)
  }

  usageDetailsMonthly(userId: number){
    return this.http.get(`http://localhost:8081/auth/usageDetails/${userId}`)
  }

}
