import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketService } from 'src/app/services/ticket.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-ticket-form',
  templateUrl: './ticket-form.component.html',
  styleUrls: ['./ticket-form.component.css']
})
export class TicketFormComponent implements OnInit {
  ticket: any = {
    employeeName: '',
    employeeCode: '',
    position: '',
    priority: 'Medium',
    title: '',
    description: '',
    status: 'Open',
    assignedTo: 0,
  };
  ticketId: number | null = null;
  isEditMode = false;

  positions = ['Trainee', 'Developer', 'Manager', 'Higher Management'];
  priorities = ['Low', 'Medium', 'High'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ticketService: TicketService,
    private snackBar: MatSnackBar,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.ticketId = Number(this.route.snapshot.paramMap.get('id'));

    // If editing an existing ticket
    if (this.ticketId) {
      this.isEditMode = true;
      this.ticketService.getTicketById(this.ticketId).subscribe({
        next: (data) => {
          this.ticket = data;
        },
        error: (err) => {
          this.snackBar.open('Error loading ticket: ' + err, 'Close', { duration: 3000 });
        }
      });
    } else {
      // If creating a new ticket, fetch employee details from AuthService
      const user = this.authService.getUser();
      const employeeDetails = this.authService.getEmployeeDetails(); // Prefetched details

      if (user && employeeDetails) {
        this.ticket.employeeName = employeeDetails.name || user.EmployeeName;
        this.ticket.employeeCode = employeeDetails.code || user.EmployeeCode;
        this.ticket.position = employeeDetails.position || user.Position;
        this.ticket.createdBy = user.Id;
        this.ticket.assignedTo = user.Id;
      }
    }
  }

  saveTicket(): void {
    if (this.isEditMode) {
      // Update an existing ticket
      this.ticketService.updateTicket(this.ticketId!, this.ticket).subscribe({
        next: () => {
          this.snackBar.open('Ticket updated successfully', 'Close', { duration: 3000 });
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.snackBar.open('Error updating ticket: ' + err, 'Close', { duration: 3000 });
        }
      });
    } else {
      // Create a new ticket
      this.ticketService.createTicket(this.ticket).subscribe({
        next: () => {
          this.snackBar.open('Ticket created successfully', 'Close', { duration: 3000 });
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.snackBar.open('Error creating ticket: ' + err, 'Close', { duration: 3000 });
        }
      });
    }
  }

  cancel(): void {
    // If in edit mode, go back to the ticket details page
    if (this.isEditMode) {
      this.router.navigate([`/ticket-details/${this.ticketId}`]);
    } else {
      // If creating a new ticket, redirect to dashboard
      this.router.navigate(['/dashboard']);
    }
  }
}
