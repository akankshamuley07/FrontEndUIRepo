import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { UserPlans } from '../../model/user-plans';
import { UserPlansService } from '../../service/user-plans.service';

@Component({
  selector: 'app-pending-plans-list',
  standalone: false,
  templateUrl: './pending-plans-list.component.html',
  styleUrls: ['./pending-plans-list.component.css']
})
export class PendingPlansListComponent implements OnInit {
  userPlans: UserPlans[] = [];
  showRejectModal: boolean = false;
  selectedUser: UserPlans | null = null;

  constructor(private userPlanService: UserPlansService) {}

  ngOnInit(): void {
    this.loadNewUsers();
  }

  loadNewUsers(): void {
    this.userPlanService.getPendingPlans().subscribe((data: UserPlans[]) => {
      this.userPlans = data;
    });
  }

  approveUser(userPlans: UserPlans): void {
    if (userPlans.planStatus === 'Approved') {
      Swal.fire({
        title: 'Already Approved',
        text: `${userPlans.users?.fullName} is already approved.`,
        icon: 'info',
        confirmButtonText: 'OK'
      });
      return;
    }

    Swal.fire({
      title: 'Are you sure?',
      text: `Do you want to approve ${userPlans.users?.fullName}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, approve!',
      cancelButtonText: 'No, cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        if (userPlans.userPlanId !== undefined) {
          this.userPlanService.updatePlanStatus(userPlans.userPlanId, 'Approved', true).subscribe(() => {
            Swal.fire(
              'Approved!',
              `${userPlans.users?.fullName} has been approved.`,
              'success'
            );
            this.loadNewUsers(); // Refresh the user list
          });
        } else {
          Swal.fire(
            'Error',
            'User Plan ID is undefined.',
            'error'
          );
        }
      }
    });
  }

  openRejectModal(userPlan: UserPlans): void {
    this.selectedUser = userPlan;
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
      Swal.fire({
        title: 'Are you sure?',
        text: `Do you really want to reject ${this.selectedUser.users?.fullName}'s plan?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, reject!',
        cancelButtonText: 'No, cancel'
      }).then((result) => {
        if (result.isConfirmed) {
          if (this.selectedUser?.userPlanId !== undefined) {
            this.userPlanService.updatePlanStatus(this.selectedUser.userPlanId, 'Rejected', false).subscribe(() => {
              Swal.fire(
                'Rejected!',
                `${this.selectedUser?.users?.fullName}'s plan has been rejected.`,
                'success'
              );
              this.closeRejectModal();
              this.loadNewUsers(); // Refresh the user list
            });
          } else {
            Swal.fire(
              'Error',
              'User Plan ID is undefined.',
              'error'
            );
          }
        }
      });
    } else {
      Swal.fire(
        'Error',
        'Please provide a rejection comment.',
        'error'
      );
    }
  }
}