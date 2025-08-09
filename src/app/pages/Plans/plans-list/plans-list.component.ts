import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Plans } from '../../../model/plans';
import { PlansService } from '../../../service/plans.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-plans-list',
  standalone: false,
  
  templateUrl: './plans-list.component.html',
  styleUrl: './plans-list.component.css'
})
export class PlansListComponent implements OnInit{
  planForm!: FormGroup;
  plans: Plans[] = [];
  isEditMode = false;
  currentPlanId!: number;
  @ViewChild('addPlanDialog') addPlanDialog!: TemplateRef<any>;

  constructor(
    private fb: FormBuilder,
    private planService: PlansService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.planForm = this.fb.group({
      planName: ['', Validators.required],
      price: ['', Validators.required],
      location: ['', Validators.required],
      description: ['', Validators.required],
      date: [new Date()] // Set default date to today
    });
    this.loadPlans();
  }

  loadPlans(): void {
    this.planService.getAllplans().subscribe(plans => {
      this.plans = plans;
    });
  }

  openAddPlanDialog(): void {
    this.isEditMode = false;
    this.planForm.reset({ date: new Date() }); // Reset form and set default date to today
    this.dialog.open(this.addPlanDialog);
  }

  onSubmit(): void {
    if (this.planForm.valid) {
      const planData: Plans = this.planForm.value;
      if (this.isEditMode) {
        this.planService.updatePlan(this.currentPlanId, planData).subscribe(response => {
          this.dialog.closeAll();
          this.planForm.reset();
          this.loadPlans();
          Swal.fire({
            title: 'Success!',
            text: 'Plan updated successfully',
            icon: 'success',
            confirmButtonText: 'OK'
          });
        });
      } else {
        this.planService.addPlan(planData).subscribe(response => {
          this.dialog.closeAll();
          this.planForm.reset();
          this.loadPlans();
          Swal.fire({
            title: 'Success!',
            text: 'Plan added successfully',
            icon: 'success',
            confirmButtonText: 'OK'
          });
        });
      }
    } else {
      Swal.fire({
        title: 'Error!',
        text: 'Please fill in all required fields',
        icon: 'error',
        confirmButtonText: 'OK'
      });
    }
  }

  onCancel(): void {
    this.dialog.closeAll();
  }

  editPlan(plan: Plans): void {
    this.isEditMode = true;
    this.currentPlanId = plan.planId;
    this.planForm.patchValue(plan);
    this.dialog.open(this.addPlanDialog);
  }

  deletePlan(planId: number): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you really want to delete this plan?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        this.planService.deletePlan(planId).subscribe(() => {
          this.loadPlans();
          Swal.fire({
            title: 'Deleted!',
            text: 'Plan deleted successfully',
            icon: 'success',
            confirmButtonText: 'OK'
          });
        });
      }
    });
  }

  dateFilter = (d: Date | null): boolean => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d ? d.getTime() >= today.getTime() : false;
  };
}
