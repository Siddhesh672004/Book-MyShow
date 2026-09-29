import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';

// user's movie list with search, newest / oldest sort, paging and the Book Now buttons
@Component({
  selector: 'app-userviewmovie',
  templateUrl: './userviewmovie.component.html',
  styleUrls: ['./userviewmovie.component.css']
})
export class UserviewmovieComponent implements OnInit {

  movies: Movie[] = [];          // everything from the backend, never changed by search / sort
  errorMessage: string = '';
  isLoading: boolean = false;

  searchText: string = '';       // what the user typed in the search box
  sortOrder: string = 'newest';  // 'newest' or 'oldest'

  // simple paging -> only 5 rows on screen at a time
  page: number = 1;
  pageSize: number = 5;

  constructor(private movieService: MovieService, private router: Router) { }

  ngOnInit(): void {
    this.loadMovies();
  }

  // runs on every key press in the search box -> (input)="onSearch($event)"
  onSearch(event: Event): void {
    this.searchText = (event.target as HTMLInputElement).value;
    this.page = 1;   // new search -> start again from page 1
  }

  // runs when the Newest / Oldest dropdown changes -> (change)="onSortChange($event)"
  onSortChange(event: Event): void {
    this.sortOrder = (event.target as HTMLSelectElement).value;
    this.page = 1;
  }

  clearSearch(): void {
    this.searchText = '';
    this.page = 1;
  }

  // step 1: keep the movies whose title or genre has the search text
  // step 2: sort them, a bigger movieId = added later = newer
  get filteredMovies(): Movie[] {
    const text = this.searchText.trim().toLowerCase();
    const result = this.movies.filter(movie =>
      movie.title.toLowerCase().includes(text) || movie.genre.toLowerCase().includes(text));

    if (this.sortOrder === 'newest') {
      result.sort((a, b) => b.movieId! - a.movieId!);
    } else {
      result.sort((a, b) => a.movieId! - b.movieId!);
    }
    return result;
  }

  // step 3: paging works on the filtered list, not on all movies
  get totalPages(): number {
    return Math.ceil(this.filteredMovies.length / this.pageSize) || 1;
  }

  get pagedMovies(): Movie[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredMovies.slice(start, start + this.pageSize);
  }

  changePage(step: number): void {
    this.page += step;
  }

  loadMovies(): void {
    this.isLoading = true;
    this.movieService.getAllMovies().subscribe({
      next: (data) => {
        this.movies = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load movies';
        this.isLoading = false;
      }
    });
  }

  // opens the booking page for that movie -> /user/bookMovie/3
  navigateToBooking(movieId: number): void {
    this.router.navigate(['/user/bookMovie', movieId]);
  }
}
