import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../../service/login.service';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  title = 'capstone';
  username: string | null = '';
  isProfileMenuVisible = false;

  constructor(private router: Router, private loginService: LoginService) {}

  ngOnInit() {
    if (typeof localStorage !== 'undefined') {
      this.username = localStorage.getItem('userNameString');
    }
  }

  toggleProfileMenu() {
    this.isProfileMenuVisible = !this.isProfileMenuVisible;
  }

  logout() {
    this.loginService.logout();
     // Assuming you have a logout method in your AuthService
     this.isProfileMenuVisible = !this.isProfileMenuVisible;
    this.router.navigate(['/login']);
  }

}
