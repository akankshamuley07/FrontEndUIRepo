import { Component, OnInit } from '@angular/core';
import { LoginService } from '../../service/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header-footer',
  standalone: false,
  
  templateUrl: './header-footer.component.html',
  styleUrl: './header-footer.component.css'
})
export class HeaderFooterComponent {
  isProfileMenuVisible = false;
  username: string | null = '';
 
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
    // Implement logout logic here
    this.loginService.logout();
     // Assuming you have a logout method in your AuthService
     this.isProfileMenuVisible = !this.isProfileMenuVisible;
    this.router.navigate(['/login']);
  }
}
