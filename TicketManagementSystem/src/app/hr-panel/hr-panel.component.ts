import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-hr-panel',
  templateUrl: './hr-panel.component.html',
  styleUrls: ['./hr-panel.component.css']
})
export class HrPanelComponent implements OnInit {

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    // Optionally, you can add logic here to fetch data for HR dashboard if necessary
    // For example, displaying employees, stats, etc.
  }

  // Ensure HR users can log out
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
