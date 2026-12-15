import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:51140/api';  // Base URL of your API
  private userRole: string = '';
  private user: any = null;
  private employeeDetails: any = null;

  constructor(private http: HttpClient) {
    this.loadFromLocalStorage();
  }

  // Method to load user data from localStorage
  private loadFromLocalStorage(): void {
    this.userRole = (localStorage.getItem('user_role') || '').toLowerCase();
    this.user = JSON.parse(localStorage.getItem('user') || '{}');
    this.employeeDetails = JSON.parse(localStorage.getItem('employee_details') || '{}');
  }

  // Login method
  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/auth/login`, { username, password }).pipe(
      tap(response => {
        console.log('Login response:', response); // Log response to verify data

        if (response.success && response.user) {
          this.setUser(response.user);
          this.setUserRole(response.role);

          const userId = response.user.id || response.user.UserId;  // Ensure we handle both 'id' and 'UserId'
          console.log('User ID:', userId);

          if (userId) {
            this.fetchUserDetails(userId).subscribe(); // Fetch user details (same as employee) after successful login
          } else {
            console.warn('User ID not found in login response:', response.user);
          }
        } else {
          console.error('Login failed or user data missing:', response);
        }
      })
    );
  }

  // Method to fetch user details (same as employee details)
  private fetchUserDetails(userId: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/users/${userId}`).pipe(
      tap(details => this.setEmployeeDetails(details)), // Set user details as employee details
      catchError(error => {
        console.error('Error fetching user details:', error);
        return throwError(error); // Or handle the error appropriately
      })
    );
  }

  // Method to store user (employee) details in localStorage
  private setEmployeeDetails(details: any): void {
    this.employeeDetails = details;
    localStorage.setItem('employee_details', JSON.stringify(details));
  }

  // Get stored user (employee) details
  public getEmployeeDetails(): any {
    if (!this.employeeDetails) {
      this.employeeDetails = JSON.parse(localStorage.getItem('employee_details') || '{}');
    }
    return this.employeeDetails;
  }

  // Set user data and store it in localStorage
  public setUser(user: any): void {
    this.user = user;
    localStorage.setItem('user', JSON.stringify(user));
  }

  // Get stored user data
  public getUser(): any {
    if (!this.user) {
      this.user = JSON.parse(localStorage.getItem('user') || '{}');
    }
    return this.user;
  }

  // Set user role and store it in localStorage
  public setUserRole(role: string): void {
    this.userRole = role.toLowerCase().replace(/\s+/g, '');
    localStorage.setItem('user_role', this.userRole);
  }

  // Get stored user role
  public getUserRole(): string {
    if (!this.userRole) {
      this.userRole = (localStorage.getItem('user_role') || '').toLowerCase();
    }
    return this.userRole;
  }

  // Check if the user is logged in
  public isLoggedIn(): boolean {
    return !!this.getUserRole();
  }

  // Logout method
  public logout(): void {
    this.userRole = '';
    this.user = null;
    this.employeeDetails = null;

    localStorage.removeItem('user_role');
    localStorage.removeItem('user');
    localStorage.removeItem('employee_details');
  }

  // Role check methods
  public isAdmin(): boolean {
    return this.getUserRole() === 'admin';
  }

  public isSystemAdmin(): boolean {
    return this.getUserRole() === 'systemadmin';
  }

  public isHR(): boolean {
    return this.getUserRole() === 'hr';
  }

  public isUser(): boolean {
    return this.getUserRole() === 'user';
  }

  // Add method to fetch user tickets for 'user' role
  public getTicketsForUser(userId: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/tickets/user-tickets/${userId}`).pipe(
      tap(response => {
        console.log('Tickets for user:', response);
      })
    );
  }

  // Create User method
  public createUser(userData: any): Observable<any> {
    const payload = {
      ...userData,
      Email: userData.Email || '',
      Phone: userData.Phone || '',
      EmployeeCode: userData.EmployeeCode || ''
    };
    return this.http.post<any>(`${this.baseUrl}/users/create`, payload);
  }
}
