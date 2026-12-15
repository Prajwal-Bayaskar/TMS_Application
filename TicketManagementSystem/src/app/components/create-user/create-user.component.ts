import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';  // <-- Add Router import if you want navigation

@Component({
  selector: 'app-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.css']
})
export class CreateUserComponent {
  createUserForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';

  availableRoles = ["admin", "hr", "user", "systemadmin"];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private router: Router  // <-- Inject Router
  ) {
    this.createUserForm = this.fb.group({
      Username: ['', [Validators.required, Validators.minLength(4)]],
      PasswordHash: ['', [Validators.required, Validators.minLength(6)]],
      EmployeeName: ['', Validators.required],
      Position: ['', Validators.required],
      Role: ['', Validators.required],  // Default set to blank to show "Select Role"
      Email: ['', [Validators.required, Validators.email]],
      Phone: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.createUserForm.invalid) {
      return;
    }

    const formData = {
      ...this.createUserForm.value,
      CreatedDate: new Date()
    };

    this.authService.createUser(formData).subscribe({
      next: (response) => {
        this.snackBar.open('User created successfully!', 'Close', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
        this.createUserForm.reset();
        console.log(response);
      },
      error: (error) => {
        this.snackBar.open(this.handleError(error), 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error(error);
      }
    });
  }

  // ✅ Cancel logic
  onCancel(): void {
    this.createUserForm.reset(); // Clear form

    // Optional: navigate to another page, e.g., user list
    this.router.navigate(['/users']);  // Adjust route as needed
  }

  private handleError(error: any): string {
    if (error.error && error.error.message) {
      return error.error.message;
    }
    return 'Failed to create user. Please try again.';
  }

  get username() {
    return this.createUserForm.get('Username');
  }

  get password() {
    return this.createUserForm.get('PasswordHash');
  }

  get employeeName() {
    return this.createUserForm.get('EmployeeName');
  }

  get position() {
    return this.createUserForm.get('Position');
  }

  get role() {
    return this.createUserForm.get('Role');
  }

  get email() {
    return this.createUserForm.get('Email');
  }

  get phone() {
    return this.createUserForm.get('Phone');
  }
}
