import { Component, OnInit } from '@angular/core';
import { BookingService } from '../../services/booking.service';

// "my bookings" page for the logged in user
@Component({
  selector: 'app-userviewbooking',
  templateUrl: './userviewbooking.component.html',
  styleUrls: ['./userviewbooking.component.css']
})
export class UserviewbookingComponent implements OnInit {

  // any[] because each booking comes with the full movie inside it
  bookings: any[] = [];
  // saved in localStorage at login (see AuthService)
  userId: number = Number(localStorage.getItem('userId'));
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  // booking waiting for the "cancel ticket?" popup
  bookingToCancel: any = null;

  // simple paging -> only 5 rows on screen at a time
  page: number = 1;
  pageSize: number = 5;

  constructor(private bookingService: BookingService) { }

  ngOnInit(): void {
    this.loadUserBookings();
  }

  get totalPages(): number {
    return Math.ceil(this.bookings.length / this.pageSize) || 1;
  }

  get pagedBookings(): any[] {
    const start = (this.page - 1) * this.pageSize;
    return this.bookings.slice(start, start + this.pageSize);
  }

  changePage(step: number): void {
    this.page += step;
  }

  loadUserBookings(): void {
    // spinner only the first time, when we reload after an action the old table stays until the new one arrives
    this.isLoading = this.bookings.length === 0;
    this.bookingService.getUserBookings(this.userId).subscribe({
      next: (data) => {
        this.bookings = data;
        this.isLoading = false;
        if (this.page > this.totalPages) {
          this.page = this.totalPages;
        }
      },
      error: () => {
        this.errorMessage = 'Unable to load your bookings';
        this.isLoading = false;
      }
    });
  }

  // cancel button only opens the popup
  askCancel(booking: any): void {
    this.bookingToCancel = booking;
  }

  closeCancel(): void {
    this.bookingToCancel = null;
  }

  // "Yes, Cancel" on the popup
  cancelBooking(bookingId: number): void {
    this.bookingToCancel = null;
    this.bookingService.deleteBooking(bookingId).subscribe({
      next: () => {
        this.successMessage = 'Ticket cancelled';
        this.errorMessage = '';
        this.loadUserBookings();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Unable to cancel booking';
        this.successMessage = '';
      }
    });
  }
}
