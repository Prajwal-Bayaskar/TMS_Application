import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private apiUrl = 'http://localhost:51140/api/tickets'; // Base URL for API

  constructor(private http: HttpClient) {}

  // ✅ Get all tickets
  getTickets(): Observable<any[]> {
    console.log('[TicketService] Fetching all tickets from:', this.apiUrl);
    return this.http.get<any[]>(this.apiUrl)
      .pipe(
        catchError(this.handleError)
      );
  }

  // ✅ Get ticket by ID
  getTicketById(id: number): Observable<any> {
    console.log('[TicketService] Fetching ticket with ID:', id);
    return this.http.get<any>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  // ✅ Create a new ticket
  createTicket(ticket: any): Observable<any> {
    console.log('[TicketService] Creating new ticket:', ticket);
    return this.http.post<any>(`${this.apiUrl}/create`, ticket)
      .pipe(
        catchError(this.handleError)
      );
  }

  // ✅ Update an existing ticket
  updateTicket(id: number, ticket: any): Observable<any> {
    console.log('[TicketService] Updating ticket ID:', id, 'with data:', ticket);
    return this.http.put<any>(`${this.apiUrl}/${id}`, ticket)
      .pipe(
        catchError(this.handleError)
      );
  }

  // ✅ Update the status of a ticket
  updateTicketStatus(id: number, status: string): Observable<any> {
    console.log('[TicketService] Updating status of ticket ID:', id, 'to status:', status);
    return this.http.put<any>(`${this.apiUrl}/status/${id}`, { Status: status }) // Ensure capital "S"
      .pipe(
        catchError(this.handleError)
      );
  }

  // ✅ Delete a ticket by ID
  deleteTicket(id: number): Observable<any> {
    console.log('[TicketService] Deleting ticket with ID:', id);
    return this.http.delete<any>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  // ✅ Get tickets by user ID (assigned or created by the user)
  getTicketsByUserId(userId: number): Observable<any[]> {
    console.log('[TicketService] Fetching tickets for user ID:', userId);
    return this.http.get<any[]>(`${this.apiUrl}/user/${userId}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  // ✅ Centralized error handling method
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred!';

    if (error.error instanceof ErrorEvent) {
      // Client-side or network error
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

    // Log the error to the console for debugging
    console.error('API Error:', errorMessage);

    // Return an observable with a user-friendly error message
    return throwError(() => new Error(errorMessage));
  }
}
