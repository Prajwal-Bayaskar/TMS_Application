import { Component, OnInit } from '@angular/core';
import { TicketService } from 'src/app/services/ticket.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-admin-panel',
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.css']
})
export class AdminPanelComponent implements OnInit {
  tickets: any[] = [];
  displayedColumns: string[] = ['title', 'description', 'priority', 'assignedTo', 'position', 'status', 'actions'];

  isAdmin: boolean = false;
  isSystemAdmin: boolean = false;

  constructor(
    private ticketService: TicketService,
    private snackBar: MatSnackBar,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    this.isSystemAdmin = this.authService.isSystemAdmin();

    if (this.isAdmin || this.isSystemAdmin) {
      this.fetchTickets();
    } else {
      this.snackBar.open('Access denied', 'Close', { duration: 3000 });
    }
  }

  fetchTickets(): void {
    this.ticketService.getTickets().subscribe({
      next: (data) => {
        this.tickets = data;
      },
      error: (err) => {
        this.snackBar.open('Error fetching tickets: ' + err.message, 'Close', {
          duration: 3000
        });
      }
    });
  }

  updateTicketStatus(ticketId: number, status: string): void {
    this.ticketService.updateTicketStatus(ticketId, status).subscribe({
      next: () => {
        this.snackBar.open('Ticket status updated successfully', 'Close', {
          duration: 3000
        });
        this.fetchTickets();
      },
      error: (err) => {
        this.snackBar.open('Error updating ticket status: ' + err.message, 'Close', {
          duration: 3000
        });
      }
    });
  }

  deleteTicket(ticketId: number): void {
    this.ticketService.deleteTicket(ticketId).subscribe({
      next: () => {
        this.snackBar.open('Ticket deleted successfully', 'Close', {
          duration: 3000
        });
        this.fetchTickets();
      },
      error: (err) => {
        this.snackBar.open('Error deleting ticket: ' + err.message, 'Close', {
          duration: 3000
        });
      }
    });
  }

  editTicket(ticketId: number): void {
    // Add your logic to navigate to edit page
  }
}
