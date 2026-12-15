import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UserService } from '../services/user.service';
// import { TicketService } from '../services/ticket.service'; // Uncomment if handling tickets

@Component({
  selector: 'app-edit-dialog',
  templateUrl: './edit-dialog.component.html',
  styleUrls: ['./edit-dialog.component.css']
})
export class EditDialogComponent {
  editedEntity: any;
  originalEntity: any;

  constructor(
    public dialogRef: MatDialogRef<EditDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private userService: UserService,
    // private ticketService: TicketService // Uncomment if ticket service exists
  ) {
    console.log('Dialog received data:', data);

    if (data && data.entityData) {
      this.originalEntity = JSON.parse(JSON.stringify(data.entityData)); // Deep copy
      this.editedEntity = JSON.parse(JSON.stringify(data.entityData));
    } else {
      console.error('No entityData provided in dialog data.');
      this.dialogRef.close({ success: false, message: 'Invalid data received.' });
    }
  }

  onSave(): void {
    if (!this.editedEntity) {
      console.error("Invalid entity data, cannot save.");
      return;
    }

    const changes = this.getChanges(this.originalEntity, this.editedEntity);

    if (Object.keys(changes).length === 0) {
      console.log("No changes detected.");
      this.dialogRef.close({ success: false, message: 'No changes to save.' });
      return;
    }

    console.log("Changes detected:", changes);

    if (this.data.entityType === 'user') {
      this.updateUser(this.editedEntity);
    } 
    // else if (this.data.entityType === 'ticket') {
    //   this.updateTicket(this.editedEntity);
    // } 
    else {
      console.warn('Unsupported entity type:', this.data.entityType);
      this.dialogRef.close({ success: false, message: 'Unsupported entity type.' });
    }
  }

  private updateUser(updatedUser: any): void {
    const userId = updatedUser.Id;
    if (!userId) {
      console.error("User ID is required for update.");
      return;
    }

    this.userService.updateUser(userId, updatedUser).subscribe(
      response => {
        console.log('User updated successfully:', response);
        this.dialogRef.close({ success: true, message: 'User updated successfully.', data: response });
      },
      error => {
        console.error('Error updating user:', error);
        this.dialogRef.close({ success: false, message: 'Error updating user.' });
      }
    );
  }

  

  onCancel(): void {
    this.dialogRef.close({ success: false, message: 'Operation canceled.' });
  }

  private getChanges(original: any, edited: any): any {
    const changes: any = {};
    for (const key in edited) {
      if (edited.hasOwnProperty(key) && JSON.stringify(edited[key]) !== JSON.stringify(original[key])) {
        changes[key] = edited[key];
      }
    }
    return changes;
  }
}
