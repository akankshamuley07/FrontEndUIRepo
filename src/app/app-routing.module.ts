import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { LayoutComponent } from './pages/layout/layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { UsersListComponent } from './pages/users-list/users-list.component';
import { RegistrationComponent } from './pages/registration/registration.component';
import { SearchPlansComponent } from './user/search-plans/search-plans.component';
import { PlansListComponent } from './pages/Plans/plans-list/plans-list.component';
import { PendingPlansListComponent } from './pages/pending-plans-list/pending-plans-list.component';
import { HeaderFooterComponent } from './pages/header-footer/header-footer.component';
import { UsagedetailsComponent } from './pages/usagedetails/usagedetails.component';

const routes: Routes = [

  {
    path:'',
    redirectTo:'login',
    pathMatch:'full'
  },
  {
    path:'login',
    component:LoginComponent
  },
  {
    path: '',
    component:HeaderFooterComponent,
    children: [
      {
        path: 'register',
        component: RegistrationComponent
      },
      {
        path: 'searchPlans',
        component: SearchPlansComponent
      },
      {
        path: 'usageDetails',
        component: UsagedetailsComponent
      }
    ]
  },
  {
    path:'',
    component:LayoutComponent,
    children:[
      
      {
        path:'dashboard',
        component:DashboardComponent
      },
      {
        path:'approve/rejecteUser',
        component:UsersListComponent
      },
      {
        path: 'plans',
        component:PlansListComponent
      },
      {
        path:'approve/rejectPlans',
        component:PendingPlansListComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
