import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { UserService } from '../../service/user.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registration',
  standalone: false,
  
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent implements OnInit {
  registrationForm!: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient, private userService: UserService, private router: Router) {}

  ngOnInit(): void {
    this.registrationForm = this.fb.group({
      fullName: ['', Validators.required],
      mailId: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\(\d{3}\)-\d{3}-\d{4}$/)]],
      ssn: ['', Validators.required],
      addressLine1: ['', Validators.required],
      addressLine2: [''],
      zipcode: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      status: ['NEW'],
      role: ['User']
    });
  }

  onSubmit(): void {
    if (this.registrationForm.valid) {
      this.userService.register(this.registrationForm.value).subscribe({
        next: (res: any) => {
          Swal.fire("Registered Successfully!!!", res.mailId);
          this.registrationForm.reset();
        },
        error: (error: any) => {
          console.error('Registration failed', error);
          Swal.fire('Error', error.error.errordesc, 'error');
        }
      });
    } else {
      Swal.fire('Error', 'Please fill in all required fields correctly.', 'error');
    }
  }
  navigateToLogin(): void {
    this.router.navigate(['/login']); // Navigate to login page
  }

}
