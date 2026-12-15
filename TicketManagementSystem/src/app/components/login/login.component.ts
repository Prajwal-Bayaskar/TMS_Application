import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  hidePassword: boolean = true;

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(4)]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.snackBar.open('Please enter valid credentials.', 'Close', { duration: 3000 });
      return;
    }

    const { username, password } = this.loginForm.value;

    this.authService.login(username, password).subscribe({
      next: (response) => {
        if (response && response.success) {
          const role = this.authService.getUserRole();
   
          switch (role) {
            case 'system admin':
              this.router.navigate(['/system-admin-panel']);
              break;
            case 'admin':
              this.router.navigate(['/dashboard']);
              break;
            case 'hr':
              this.router.navigate(['/dashboard']);
              break;
            default:
              this.router.navigate(['/dashboard']);
          }
      
          this.snackBar.open('Login successful!', 'Close', { duration: 2000 });
        } else {
          this.snackBar.open('Invalid username or password.', 'Close', { duration: 3000 });
        }
      },      
      error: () => {
        this.snackBar.open('Something went wrong. Try again later.', 'Close', { duration: 3000 });
      }
    });
  }
}
