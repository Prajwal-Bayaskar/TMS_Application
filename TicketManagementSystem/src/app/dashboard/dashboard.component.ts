import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  constructor(public authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    // You can add any initialization logic or fetch dashboard data here
  }

  // Logout function to clear session and redirect to login
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // Method to check if the logged-in user is a "User"
  isUser(): boolean {
    return this.authService.isUser();
  }

  // Method to check if the logged-in user is an "Admin"
  isAdmin(): boolean {
    return this.authService.isAdmin();
  }
  isSystemAdmin():boolean{
    return this.authService.isSystemAdmin()
  }

  // Method to check if the logged-in user is HR
  isHR(): boolean {
    return this.authService.isHR();
  }
}
