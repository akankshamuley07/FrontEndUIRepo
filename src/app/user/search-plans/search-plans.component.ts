import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { PlansService } from '../../service/plans.service';
import { Plans } from '../../model/plans';
import { MatDialog } from '@angular/material/dialog';
import { UserPlansService } from '../../service/user-plans.service';
import Swal from 'sweetalert2';
import { UserPlans } from '../../model/user-plans';
import { Users } from '../../model/user';
import { debounceTime } from 'rxjs';
import { FormControl } from '@angular/forms';
import { BillService } from '../../service/bill.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search-plans',
  standalone: false,
  
  templateUrl: './search-plans.component.html',
  styleUrl: './search-plans.component.css'
})
export class SearchPlansComponent implements OnInit{
  plans: Plans[] = [];
  plan: Plans[] = [];
  userPlans: UserPlans[] = [];
  users: Users[] = [];
  selectedPlan: string | undefined;
  searchResults: Plans[] = [];
  location = new FormControl('');
  date!: Date;
  selectedOption: string = 'new';
  searchPerformed = false;
  minDate: Date;

  @ViewChild('subscribeDialog') subscribeDialog!: TemplateRef<any>;
  dialogData = {
    planId: undefined,
    planName: '',
    location: '',
    price: 0,
    requiredFrom: '',
    requiredTo: '',
    autoTerminated: false,
    alertRequired: false
  };

  constructor(
    private planService: PlansService,
    private userPlanService: UserPlansService,
    public dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    private billService: BillService,
    private router: Router
  ) {
    this.minDate = new Date(); // Set the minimum date to today
  }

  ngOnInit(): void {
    this.setOption('new');
    this.fetchPlans();
  }

  setOption(option: string) {
    this.selectedOption = option;
    if (option === 'existing') {
      this.fetchSubscribedPlans();
    } else {
      this.fetchNewPlans();
    }
  }

  fetchNewPlans() {
    const userId = this.getUserIdFromLocalStorage();
    if (userId) {
      this.planService.getNewPlanStatus(userId).subscribe((data: Plans[]) => {
        this.plans = data;
        this.cdr.detectChanges(); // Force change detection
      });
    }
  }

  fetchSubscribedPlans() {
    const userId = this.getUserIdFromLocalStorage();
    if (userId) {
      this.userPlanService.getExistingPlans(true, userId).subscribe((data: UserPlans[]) => {
        this.userPlans = data;
        console.log('Fetched user plans:', this.userPlans); 
        this.cdr.detectChanges(); // Force change detection
      });
    }
  }

  fetchPlans() {
    this.planService.getAllplans().subscribe((data: Plans[]) => {
      this.plan = data;
      this.cdr.detectChanges(); // Force change detection
    });
  }

  searchPlans() {
    if (!this.plans || this.plans.length === 0) {
      Swal.fire({
        title: 'No Results Found',
        text: 'No plans available to search.',
        icon: 'info',
        confirmButtonText: 'OK'
      });
      return;
    }
  
    const params = {
      location: this.location.value,
      planName: this.selectedPlan
    };
  
    // Check if both location and planName are empty
    if (!params.location && !params.planName) {
      Swal.fire({
        title: 'No Results Found',
        text: 'Please enter a location or plan name to search.',
        icon: 'info',
        confirmButtonText: 'OK'
      });
      return;
    }
  
    console.log('Search parameters:', params);
  
    this.searchResults = this.plans.filter(plans => {
      const matchesLocation = !params.location || (plans && plans.location.toLowerCase().startsWith(params.location.toLowerCase()));
      const matchesPlanName = !params.planName || (plans && plans.planName.includes(params.planName));
      return matchesLocation && matchesPlanName;
    });
  
    this.searchPerformed = this.searchResults.length > 0;
  
    if (this.searchResults.length === 0) {
      Swal.fire({
        title: 'No Results Found',
        text: 'No plans match your search criteria.',
        icon: 'info',
        confirmButtonText: 'OK'
      });
    }
  }

  openSubscribeDialog(plan: any): void {
    this.dialogData = {
      planId: plan.planId,
      planName: plan.planName,
      location: plan.location,
      price: plan.price,
      requiredFrom: '',
      requiredTo: '',
      autoTerminated: false,
      alertRequired: false
    };
    const dialogRef = this.dialog.open(this.subscribeDialog, {
      width: '400px',
      data: this.dialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.subscribePlan(result);
      }
    });
  }

  validateSubscriptionData(data: any): boolean {
    const today = new Date();
    const requiredFrom = new Date(data.requiredFrom);
    const requiredTo = new Date(data.requiredTo);
  
    // Check if requiredFrom is today or a future date
    const isRequiredFromValid = requiredFrom >= today;
  
    // Check if requiredFrom is earlier than requiredTo
    const isDateRangeValid = requiredFrom < requiredTo;
  
    return isRequiredFromValid && isDateRangeValid;
  }

  onSubscribe(dialogRef: any): void {
    if (this.validateSubscriptionData(this.dialogData)) {
      dialogRef.close(this.dialogData);
    } else {
      let errorMessage = 'Please fill in all required fields before subscribing.';
      const today = new Date();
      const requiredFrom = new Date(this.dialogData.requiredFrom);
      const requiredTo = new Date(this.dialogData.requiredTo);
  
      if (requiredFrom < today) {
        errorMessage = 'Required From date should be today or a future date.';
      } else if (requiredFrom >= requiredTo) {
        errorMessage = 'Required From date should be earlier than Required To date.';
      }
  
      Swal.fire({
        title: 'Invalid Date',
        text: errorMessage,
        icon: 'warning',
        confirmButtonText: 'OK'
      });
    }
  }
  resetSearchState() {
    this.searchPerformed = false;
    this.searchResults = [];
    this.selectedOption = 'new';
  }

  clearFields() {
    this.location.setValue('');
    this.selectedPlan = undefined;
    this.date = new Date();
    this.resetSearchState(); // Reset the search state
    this.fetchNewPlans(); // Fetch the plans again to reset the state
  }

  subscribePlan(data: any): void {
    const userId = this.getUserIdFromLocalStorage();
    if (!userId) {
      Swal.fire({
        title: 'Error!',
        text: 'User ID not found. Please log in again.',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      return;
    }
  
    const userPlans = {
      plans: {
        planId: data.planId
      },
      users: {
        userId: userId
      },
      autoTerminated: data.autoTerminated,
      alertRequired: data.alertRequired,
      requiredFrom: data.requiredFrom,
      requiredTo: data.requiredTo,
      planStatus: "Pending"
    };
  
    this.userPlanService.subscribe(userPlans).subscribe(response => {
      Swal.fire({
        title: 'Subscribed!',
        text: 'You have successfully subscribed to the plan.',
        icon: 'success',
        confirmButtonText: 'OK'
      });
  
      // Remove the subscribed plan from the plans array
      this.plans = this.plans.filter(plan => plan.planId !== data.planId);
      this.cdr.detectChanges(); // Force change detection
    });
  }

  unsubscribePlan(userPlanId: number): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you really want to unsubscribe from the plan?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, unsubscribe',
      cancelButtonText: 'No, keep it'
    }).then((result) => {
      if (result.isConfirmed) {
        this.userPlanService.unsubscribe(userPlanId).subscribe(response => {
          Swal.fire({
            title: 'Unsubscribed!',
            text: 'You have successfully unsubscribed from the plan.',
            icon: 'success',
            confirmButtonText: 'OK'
          });
          this.fetchSubscribedPlans();
        });
      }
    });
  }
  generateBill(userPlanId: number): void {
    this.billService.generateBill(userPlanId).subscribe(response => {
      const blob = new Blob([response], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'bill.pdf';
      link.click();
      window.URL.revokeObjectURL(url);
    });
  }

  getUserIdFromLocalStorage(): number | undefined {
    if (typeof localStorage !== 'undefined') {
      const userId = localStorage.getItem('userId');
      return userId ? Number(userId) : undefined;
    }
    return undefined;
  }

  usagePage(): void
  {
 
      this.router.navigate(['/usageDetails']); // Navigate to login page
    
  }
}




