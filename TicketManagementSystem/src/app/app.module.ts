import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './material/material.module'; // Import MaterialModule
import { AppRoutingModule } from './app-routing.module'; // Import AppRoutingModule (to handle routing)

import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { TicketFormComponent } from './components/ticket-form/ticket-form.component';
import { AdminPanelComponent } from './admin-panel/admin-panel.component';
import { CreateUserComponent } from './components/create-user/create-user.component';
import { HrPanelComponent } from './hr-panel/hr-panel.component';
import { SystemAdminPanelComponent } from './system-admin-panel/system-admin-panel.component';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';
import { MyTicketsComponent } from './my-tickets/my-tickets.component';

import { AuthService } from './services/auth.service';
import { TicketService } from './services/ticket.service';
import { AuthGuard } from './guard/auth.guard';
import { HROrAdminGuard } from './guard/hr-or-admin.guard';
import { SystemAdminGuard } from './guard/systemadmin.guard';

// Angular Material Imports
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatPaginatorModule } from '@angular/material/paginator';  // Added MatPaginatorModule
import { MatSortModule } from '@angular/material/sort';            // Added MatSortModule
import { MatTableModule } from '@angular/material/table';          // Added MatTableModule
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    TicketFormComponent,
    AdminPanelComponent,
    CreateUserComponent,
    HrPanelComponent,
    SystemAdminPanelComponent,
    EditDialogComponent,
    MyTicketsComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    MaterialModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,
    MatSnackBarModule,
    MatPaginatorModule, // Added MatPaginatorModule
    MatSortModule,      // Added MatSortModule
    MatTableModule,     // Added MatTableModule
    AppRoutingModule,   // Import AppRoutingModule here
  ],
  providers: [AuthService, TicketService, AuthGuard, HROrAdminGuard, SystemAdminGuard],
  bootstrap: [AppComponent]
})
export class AppModule { }
