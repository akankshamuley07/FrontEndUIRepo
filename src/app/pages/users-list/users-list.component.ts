import { Component, OnInit } from '@angular/core';
import { UserService } from '../../service/user.service';
import { Users } from '../../model/user';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-users-list',
  standalone: false,
  
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css'
})
export class UsersListComponent implements OnInit {
  users: Users[] = [];
  showRejectModal: boolean = false;
  selectedUser: Users | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadNewUsers();
  }

  loadNewUsers(): void {
    this.userService.getNewUsers().subscribe((data: Users[]) => {
      this.users = data;
    });
  }

  approveUser(users: Users): void {
    if (users.status === 'Approved') {
      Swal.fire({
        title: 'Already Approved',
        text: `${users.fullName} is already approved.`,
        icon: 'info',
        confirmButtonText: 'OK'
      });
      return;
    }

    Swal.fire({
      title: 'Are you sure?',
      text: `Do you want to approve ${users.fullName}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, approve!',
      cancelButtonText: 'No, cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        users.status = 'Approved';
        this.userService.updateUserStatus(users).subscribe(() => {
          Swal.fire(
            'Approved!',
            `${users.fullName} has been approved.`,
            'success'
          );
          this.loadNewUsers(); // Refresh the user list
        });
      }
    });
  }

  openRejectModal(users: Users): void {
    this.selectedUser = users;
    this.showRejectModal = true;
  }

  closeRejectModal(): void {
    this.showRejectModal = false;
    this.selectedUser = null;
  }

  clearComment(): void {
    if (this.selectedUser) {
      this.selectedUser.rejectionComment = '';
    }
  }

  submitRejection(): void {
    if (this.selectedUser && this.selectedUser.rejectionComment) {
      this.selectedUser.status = 'Rejected';
      this.userService.updateUserStatus(this.selectedUser).subscribe(() => {
        this.closeRejectModal();
        this.loadNewUsers(); // Refresh the user list
      });
    } else {
      Swal.fire(
        'Error',
        'Please provide a rejection comment.',
        'error'
      );
    }
  }

  approveAllUsers(): void {
    const newUsers = this.users.filter(user => user.status === 'NEW');

    if (newUsers.length === 0) {
      Swal.fire({
        title: 'No New Users',
        text: 'There are no new users to approve.',
        icon: 'info',
        confirmButtonText: 'OK'
      });
      return;
    }

    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to approve all new users?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, approve all!',
      cancelButtonText: 'No, cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.userService.approveOrRejectAllUsers('Approved').subscribe(() => {
          this.loadNewUsers(); // Refresh the user list
          Swal.fire(
            'Approved!',
            'All new users have been approved.',
            'success'
          );
        });
      }
    });
  }

  rejectAllUsers(): void {
    const newUsers = this.users.filter(user => user.status === 'NEW');

    if (newUsers.length === 0) {
      Swal.fire({
        title: 'No New Users',
        text: 'There are no new users to reject.',
        icon: 'info',
        confirmButtonText: 'OK'
      });
      return;
    }

    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to reject all new users?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, reject all!',
      cancelButtonText: 'No, cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.userService.approveOrRejectAllUsers('Rejected').subscribe(() => {
          this.loadNewUsers(); // Refresh the user list
          Swal.fire(
            'Rejected!',
            'All new users have been rejected.',
            'success'
          );
        });
      }
    });
  }
}

