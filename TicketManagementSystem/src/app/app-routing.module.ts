import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './components/login/login.component';
import { TicketFormComponent } from './components/ticket-form/ticket-form.component';
import { AdminPanelComponent } from './admin-panel/admin-panel.component';
import { HrPanelComponent } from './hr-panel/hr-panel.component';
import { CreateUserComponent } from './components/create-user/create-user.component';
import { SystemAdminPanelComponent } from './system-admin-panel/system-admin-panel.component';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';
import { MyTicketsComponent } from './my-tickets/my-tickets.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthGuard } from './guard/auth.guard';
import { HROrAdminGuard } from './guard/hr-or-admin.guard';
import { SystemAdminGuard } from './guard/systemadmin.guard';

const routes: Routes = [
       { path: '', component: DashboardComponent, canActivate: [AuthGuard] },
       { path: 'login', component: LoginComponent },
       { path: 'ticket-form', component: TicketFormComponent, canActivate: [AuthGuard] },
       { path: 'ticket-form/:id', component: TicketFormComponent, canActivate: [AuthGuard] },
       { path: 'admin', component: AdminPanelComponent, canActivate: [AuthGuard, HROrAdminGuard] },
       { path: 'create-user', component: CreateUserComponent, canActivate: [AuthGuard, HROrAdminGuard] },
       { path: 'hr-panel', component: HrPanelComponent, canActivate: [AuthGuard, HROrAdminGuard] },
       { path: 'system-admin-panel', component: SystemAdminPanelComponent, canActivate: [SystemAdminGuard] },
       { path:  'edit-dialog', component:EditDialogComponent, canActivate:[AuthGuard]},
       { path: 'my-tickets', component: MyTicketsComponent, canActivate: [AuthGuard] },
       { path: '**', redirectTo: '', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)], // Use forRoot() here only in AppRoutingModule
  exports: [RouterModule]
})
export class AppRoutingModule { }
