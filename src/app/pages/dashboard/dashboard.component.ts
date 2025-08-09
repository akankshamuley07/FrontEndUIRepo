import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../../service/login.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit{

  username: string | null = '';
  constructor(private router: Router, private loginService: LoginService) {}

  ngOnInit() {
    if (typeof localStorage !== 'undefined') {
      this.username = localStorage.getItem('userNameString');
    }
  }
  
  logout(): void {
    this.loginService.logout(); // Assuming you have a logout method in your AuthService
    this.router.navigate(['/login']);
  }
  

}
