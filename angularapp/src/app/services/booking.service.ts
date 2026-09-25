import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking } from '../models/booking.model';
import { environment } from '../../environments/environment';

// all the booking api calls live here
@Injectable({
  providedIn: 'root'
})
export class BookingService {

  public baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // backend wants movie and user as small objects: { movie: { movieId }, user: { userId } }
  addBooking(booking: Booking): Observable<any> {
    const body = {
      seatCount: booking.seatCount,
      totalCost: booking.totalCost,
      movie: { movieId: booking.movieId },
      user: { userId: booking.userId }
    };
    return this.http.post<any>(this.baseUrl + '/booking', body);
  }

  getUserBookings(userId: number): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl + '/booking/user/' + userId);
  }

  getBookingById(bookingId: number): Observable<any> {
    return this.http.get<any>(this.baseUrl + '/booking/' + bookingId);
  }

  // used by admin for approve / reject -> { status: 'APPROVED' }
  updateBooking(bookingId: number, booking: any): Observable<any> {
    return this.http.put<any>(this.baseUrl + '/booking/' + bookingId, booking);
  }

  deleteBooking(bookingId: number): Observable<boolean> {
    return this.http.delete<boolean>(this.baseUrl + '/booking/' + bookingId);
  }

  getAllBookings(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl + '/booking');
  }
}
