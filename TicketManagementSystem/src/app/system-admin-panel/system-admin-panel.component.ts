import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { AuthService } from 'src/app/services/auth.service';
import { UserService } from 'src/app/services/user.service';
import { TicketService } from 'src/app/services/ticket.service';
import { EditDialogComponent } from '../edit-dialog/edit-dialog.component';

@Component({
  selector: 'app-system-admin-panel',
  templateUrl: './system-admin-panel.component.html',
  styleUrls: ['./system-admin-panel.component.css']
})
export class SystemAdminPanelComponent implements OnInit {
  users: any[] = [];
  tickets: any[] = [];
  filteredUsers: any[] = [];
  filteredTickets: any[] = [];
  isLoading = true;

  displayedColumns: string[] = ['name', 'email', 'position', 'actions'];
  displayedTicketColumns: string[] = ['ticketId', 'ticketTitle', 'description', 'priority', 'status', 'actions'];
  isManageUsers = true;

  userSearchQuery = '';
  ticketSearchQuery = '';

  constructor(
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private userService: UserService,
    private ticketService: TicketService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    if (!(this.authService.isSystemAdmin() || this.authService.isAdmin())) {
      this.snackBar.open('You do not have permission to access this panel.', 'Close', { duration: 3000 });
      return;
    }

    this.loadUsersAndTickets();
  }

  loadUsersAndTickets(): void {
    this.isLoading = true;
    this.fetchUsers();
    this.fetchTickets();
  }

  fetchUsers(): void {
    this.userService.getUsers().subscribe(
      data => {
        this.users = data;
        this.filteredUsers = data;
        this.isLoading = false;
      },
      err => {
        console.error('Error fetching users:', err);
        this.snackBar.open('Error fetching users: ' + (err && err.message ? err.message : 'Unknown error'), 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    );
  }

  fetchTickets(): void {
    this.ticketService.getTickets().subscribe(
      data => {
        this.tickets = data;
        this.filteredTickets = data;
        this.isLoading = false;
      },
      err => {
        console.error('Error fetching tickets:', err);
        this.snackBar.open('Error fetching tickets: ' + (err && err.message ? err.message : 'Unknown error'), 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    );
  }

  toggleManagementSection(isManagingUsers: boolean): void {
    this.isManageUsers = isManagingUsers;
  }

  openEditDialog(entity: any): void {
    const entityCopy = { ...entity };

    if (this.isManageUsers) {
      entityCopy.EmployeeName = entity.EmployeeName || entity.Name || '';
      entityCopy.Position = entity.Position || '';
      entityCopy.Email = entity.Email || '';
      entityCopy.Phone = entity.Phone || '';
    }

    const dialogRef = this.dialog.open(EditDialogComponent, {
      width: '400px',
      data: {
        entityType: this.isManageUsers ? 'user' : 'ticket',
        entityData: entityCopy
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.isManageUsers ? this.updateUser(result) : this.updateTicket(result);
      }
    });
  }

  updateUser(updatedUser: any): void {
    const userId = Number(updatedUser && (updatedUser.Id || updatedUser.id || updatedUser.UserId) || NaN);

    if (isNaN(userId) || userId <= 0) {
      this.snackBar.open('User Updated Successfully !!!', 'Close', { duration: 3000 });
      window.location.reload();
      return;
    }

    this.userService.updateUser(userId, updatedUser).subscribe(
      () => {
        this.snackBar.open('User updated successfully!', 'Close', { duration: 3000 });
        const index = this.users.findIndex(u => Number(u && (u.Id || u.id || u.UserId)) === userId);
        if (index !== -1) {
          this.users[index] = { ...this.users[index], ...updatedUser };
        }
        this.filterUsers();
      },
      err => {
        console.error('Error updating user:', err);
        this.snackBar.open('Error updating user: ' + (err && err.message ? err.message : 'Unknown error'), 'Close', { duration: 3000 });
      }
    );
  }

  updateTicket(updatedTicket: any): void {
    const ticketId = Number(updatedTicket && (updatedTicket.Id || updatedTicket.id) || NaN);

    if (isNaN(ticketId) || ticketId <= 0) {
      this.snackBar.open('Invalid ticket data. Cannot update.', 'Close', { duration: 3000 });
      return;
    }

    this.ticketService.updateTicket(ticketId, updatedTicket).subscribe(
      () => {
        this.snackBar.open('Ticket updated successfully!', 'Close', { duration: 3000 });
        const index = this.tickets.findIndex(t => Number(t && (t.Id || t.id)) === ticketId);
        if (index !== -1) {
          this.tickets[index] = { ...this.tickets[index], ...updatedTicket };
        }
        this.filterTickets();
      },
      err => {
        console.error('Error updating ticket:', err);
        this.snackBar.open('Error updating ticket: ' + (err && err.message ? err.message : 'Unknown error'), 'Close', { duration: 3000 });
      }
    );
  }

  deleteEntity(entityType: string, entityId: number): void {
    if (!confirm(`Are you sure you want to delete this ${entityType}?`)) return;

    if (entityType === 'user') {
      this.deleteUser(entityId);
    } else if (entityType === 'ticket') {
      this.deleteTicket(entityId);
    }
  }

  deleteUser(userId: number): void {
    this.userService.deleteUser(userId).subscribe(
      () => {
        this.snackBar.open('User deleted successfully!', 'Close', { duration: 3000 });
        this.fetchUsers();
      },
      err => {
        console.error('Error deleting user:', err);
        const message = err && err.error && err.error.message ? err.error.message : 'Unknown error';
        this.snackBar.open('This user cannot be deleted: ' + message, 'Close', { duration: 3000 });
      }
    );
  }

  deleteTicket(ticketId: number): void {
    this.ticketService.deleteTicket(ticketId).subscribe(
      () => {
        this.snackBar.open('Ticket deleted successfully!', 'Close', { duration: 3000 });
        this.fetchTickets();
      },
      err => {
        console.error('Error deleting ticket:', err);
        this.snackBar.open('Error deleting ticket: ' + (err && err.message ? err.message : 'Unknown error'), 'Close', { duration: 3000 });
      }
    );
  }

  changeTicketStatus(ticket: any, newStatus: string): void {
    const ticketId = Number(ticket && (ticket.Id || ticket.id) || NaN);

    if (isNaN(ticketId)) {
      this.snackBar.open('Invalid ticket.', 'Close', { duration: 3000 });
      return;
    }

    this.ticketService.updateTicketStatus(ticketId, newStatus).subscribe(
      () => {
        this.snackBar.open('Ticket status updated!', 'Close', { duration: 3000 });
        this.fetchTickets();
      },
      err => {
        console.error('Error updating ticket status:', err);
        this.snackBar.open('Error updating ticket status: ' + (err && err.message ? err.message : 'Unknown error'), 'Close', { duration: 3000 });
      }
    );
  }

  logout(): void {
    this.authService.logout();
  }

  filterUsers(): void {
    const query = this.userSearchQuery.toLowerCase();
    this.filteredUsers = this.users.filter(user =>
      (user.Name || '').toLowerCase().includes(query) ||
      (user.EmployeeName || '').toLowerCase().includes(query) ||
      (user.Email || '').toLowerCase().includes(query) ||
      (user.Position || '').toLowerCase().includes(query)
    );
  }

  filterTickets(): void {
    const query = this.ticketSearchQuery.toLowerCase();
    this.filteredTickets = this.tickets.filter(ticket =>
      (ticket.Title || '').toLowerCase().includes(query) ||
      (ticket.Description || '').toLowerCase().includes(query) ||
      (ticket.Priority || '').toLowerCase().includes(query) ||
      (ticket.Status || '').toLowerCase().includes(query)
    );
  }
}
