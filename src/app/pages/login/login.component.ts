import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginService } from '../../service/login.service';
import { Router } from '@angular/router';
import Swal from "sweetalert2"
import { JwtRequest } from '../../model/jwt-request';

@Component({
  selector: 'app-login',
  standalone: false,
  
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private loginService: LoginService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      userName: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onLogin() {
    if (this.loginForm.invalid) {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: 'Username and Password are required.',
      });
      return;
    }

    const jwtRequest: JwtRequest = this.loginForm.value;
    this.loginService.onLogin(jwtRequest).subscribe({
      next: (res: any) => {
        if (res.tokenString) {
          localStorage.setItem('tokenString', res.tokenString);
          localStorage.setItem('userId',res.userId);
          localStorage.setItem('userNameString',res.userNameString);
          this.fetchUserRole();
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            text: res.responseMessage,
          });
        }
      },
      error: (error: any) => {
        console.error('Login failed', error);
        const errorMessage = error.error?.text || error.error.errordesc;
        Swal.fire(
            'Error', errorMessage, 'error'
        );
    }
    });
  }

  fetchUserRole() {
    this.loginService.getUserRole().subscribe({
      next: (res: any) => {
        const userRole = res.role;
        if (userRole === 'ADMIN') {
          this.router.navigateByUrl('dashboard');
        } else if (userRole === 'User') {
          this.router.navigateByUrl('searchPlans');
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            text: 'Unknown user role.',
          });
        }
      },
      error: (error: any) => {
        console.error('Failed to fetch user role', error);
        Swal.fire(
          'Error', 'Failed to fetch user role', 'error'
        );
      }
    });
  }
}