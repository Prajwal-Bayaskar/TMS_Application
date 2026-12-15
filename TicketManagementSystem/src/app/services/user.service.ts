import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:51140/api/users'; // Ensure this is correct and accessible

  constructor(private http: HttpClient) {}

  // ✅ Get all users
  getUsers(): Observable<any[]> {
    console.log('[UserService] Fetching users from:', this.apiUrl);
    return this.http.get<any[]>(this.apiUrl)
      .pipe(
        catchError(this.handleError)
      );
  }

  // ✅ Create user
  createUser(user: any): Observable<any> {
    console.log('[UserService] Creating user:', user);
    return this.http.post<any>(`${this.apiUrl}/create`, user)
      .pipe(
        catchError(this.handleError)
      );
  }

  // ✅ Update user
  updateUser(userId: number, updatedUser: any): Observable<any> {
    const url = `${this.apiUrl}/update/${userId}`;
    console.log('[UserService] Updating user ID:', userId, 'Payload:', updatedUser);
    return this.http.put<any>(url, updatedUser)
      .pipe(
        catchError(this.handleError)
      );
  }

  // ✅ Delete user
  deleteUser(userId: number): Observable<any> {
    const url = `${this.apiUrl}/${userId}`; // Corrected URL, following REST conventions
    console.log('[UserService] Deleting user ID:', userId);
    return this.http.delete<any>(url)
      .pipe(
        catchError(this.handleError)
      );
  }

  // ✅ Get user by ID
  getUserById(userId: number): Observable<any> {
    const url = `${this.apiUrl}/${userId}`;
    console.log('[UserService] Fetching user ID:', userId);
    return this.http.get<any>(url)
      .pipe(
        catchError(this.handleError)
      );
  }

  // ✅ Centralized error handling with improved error messages
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred!';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Client-side error: ${error.error.message}`;
    } else {
      // Server-side error
      switch (error.status) {
        case 404:
          errorMessage = 'Resource not found.';
          break;
        case 400:
          errorMessage = 'Bad request. Please check your input.';
          break;
        case 500:
          errorMessage = 'Internal server error. Please try again later.';
          break;
        default:
          errorMessage = `Server error (${error.status}): ${error.message}`;
      }
    }

    console.error('[UserService] Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
