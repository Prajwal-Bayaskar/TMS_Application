import { Component, OnInit } from '@angular/core';
import { TicketService } from '../services/ticket.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-my-tickets',
  templateUrl: './my-tickets.component.html',
  styleUrls: ['./my-tickets.component.css']
})
export class MyTicketsComponent implements OnInit {

  tickets: any[] = [];
  userId: number | null = null;
  errorMessage: string | null = null;

  constructor(
    private ticketService: TicketService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();

    if (user) {
      this.userId = Number(user.Id || user.id || user.UserId);


      if (!isNaN(this.userId)) {
        this.loadUserTickets(this.userId);
      } else {
        this.errorMessage = 'Invalid user ID';
      }
    } else {
      this.errorMessage = 'User not logged in';
    }
  }

  loadUserTickets(userId: number): void {
    this.ticketService.getTicketsByUserId(userId).subscribe({
      next: (tickets) => {
        this.tickets = tickets;
      },
      error: (error) => {
        this.errorMessage = 'There are no Tickets';
        console.error('Error loading tickets:', error);
      }
    });
  }
}
