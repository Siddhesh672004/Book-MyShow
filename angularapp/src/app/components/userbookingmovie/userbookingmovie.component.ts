import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Movie } from '../../models/movie.model';
import { Booking } from '../../models/booking.model';
import { MovieService } from '../../services/movie.service';
import { BookingService } from '../../services/booking.service';

// the "book seats" page for one movie
@Component({
  selector: 'app-userbookingmovie',
  templateUrl: './userbookingmovie.component.html',
  styleUrls: ['./userbookingmovie.component.css']
})
export class UserbookingmovieComponent implements OnInit {

  movie: Movie | null = null;
  seatCount: number = 1;
  errorMessage: string = '';
  isLoading: boolean = false;
  isSaving: boolean = false;
  // gets filled after a successful booking -> shows the "yay" popup
  bookedBooking: any = null;

  constructor(private route: ActivatedRoute,
              private router: Router,
              private movieService: MovieService,
              private bookingService: BookingService) { }

  ngOnInit(): void {
    // movie id comes from the url -> /user/bookMovie/3
    const movieId = Number(this.route.snapshot.paramMap.get('movieId'));
    this.isLoading = true;
    this.movieService.getMovieById(movieId).subscribe({
      next: (data) => {
        this.movie = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Movie not found';
        this.isLoading = false;
      }
    });
  }

  // the - and + buttons, keeps the number between 1 and the seats left
  changeSeats(step: number): void {
    const next = this.seatCount + step;
    const max = this.movie?.availableSeats || 1;
    if (next >= 1 && next <= max) {
      this.seatCount = next;
    }
  }

  bookMovie(): void {
    if (!this.movie || !this.movie.movieId) {
      return;
    }
    this.errorMessage = '';
    this.isSaving = true;

    const booking: Booking = {
      userId: Number(localStorage.getItem('userId')),
      movieId: this.movie.movieId,
      seatCount: this.seatCount,
      totalCost: this.seatCount * this.movie.price   // just for display, backend calculates the real one
    };

    this.bookingService.addBooking(booking).subscribe({
      next: (data) => {
        this.isSaving = false;
        this.bookedBooking = data;   // popup shows up
      },
      error: (err) => {
        this.isSaving = false;
        // backend sends { message: "Only 3 seats left for ..." } when InsufficientSeatCountException is thrown
        this.errorMessage = err.error?.message || 'Unable to book this movie';
      }
    });
  }

  // button on the popup
  goToMyBookings(): void {
    this.router.navigate(['/user/view/Mybookings']);
  }
}
