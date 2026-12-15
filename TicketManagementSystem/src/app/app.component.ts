import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Ticket Management System';
  userRole: string;

  constructor(public authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.userRole = this.authService.getUser() ? this.authService.getUser().role : '';
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']); // Redirect to login page after logout
  }
}
