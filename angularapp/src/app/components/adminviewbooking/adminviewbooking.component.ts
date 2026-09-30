import { Component, OnInit } from '@angular/core';
import { BookingService } from '../../services/booking.service';

// admin sees every booking and approves / rejects the PENDING ones
@Component({
  selector: 'app-adminviewbooking',
  templateUrl: './adminviewbooking.component.html',
  styleUrls: ['./adminviewbooking.component.css']
})
export class AdminviewbookingComponent implements OnInit {

  // any[] because each booking comes with the full movie and user inside it
  bookings: any[] = [];
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;

  // the booking + action waiting for the confirm popup
  selectedBooking: any = null;
  selectedStatus: string = '';

  // simple paging -> only 5 rows on screen at a time
  page: number = 1;
  pageSize: number = 5;

  constructor(private bookingService: BookingService) { }

  ngOnInit(): void {
    this.loadBookings();
  }

  get totalPages(): number {
    return Math.ceil(this.bookings.length / this.pageSize) || 1;
  }

  get pagedBookings(): any[] {
    const start = (this.page - 1) * this.pageSize;
    return this.bookings.slice(start, start + this.pageSize);
  }

  // how many are still waiting for the admin
  get pendingCount(): number {
    return this.bookings.filter(b => b.status === 'PENDING').length;
  }

  changePage(step: number): void {
    this.page += step;
  }

  loadBookings(): void {
    // spinner only the first time, when we reload after an action the old table stays until the new one arrives
    this.isLoading = this.bookings.length === 0;
    this.bookingService.getAllBookings().subscribe({
      next: (data) => {
        this.bookings = data;
        this.isLoading = false;
        if (this.page > this.totalPages) {
          this.page = this.totalPages;
        }
      },
      error: () => {
        this.errorMessage = 'Unable to load bookings';
        this.isLoading = false;
      }
    });
  }

  // approve / reject button only opens the popup
  askStatus(booking: any, status: string): void {
    this.selectedBooking = booking;
    this.selectedStatus = status;
  }

  closeConfirm(): void {
    this.selectedBooking = null;
  }

  // "Yes" on the popup -> send the new status, then reload so the table shows it
  updateBookingStatus(bookingId: number, status: string): void {
    this.selectedBooking = null;
    this.bookingService.updateBooking(bookingId, { status: status }).subscribe({
      next: () => {
        this.successMessage = status === 'APPROVED' ? 'Booking approved ✅' : 'Booking rejected, seats are free again';
        this.errorMessage = '';
        this.loadBookings();
      },
      error: (err) => {
        // e.g. "This booking is already APPROVED"
        this.errorMessage = err.error?.message || 'Unable to update booking status';
        this.successMessage = '';
      }
    });
  }
}
