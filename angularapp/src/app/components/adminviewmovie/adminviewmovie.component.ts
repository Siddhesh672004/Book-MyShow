import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';

// admin's movie list -> search, newest / oldest sort, paging, edit / delete
@Component({
  selector: 'app-adminviewmovie',
  templateUrl: './adminviewmovie.component.html',
  styleUrls: ['./adminviewmovie.component.css']
})
export class AdminviewmovieComponent implements OnInit {

  movies: Movie[] = [];          // everything from the backend, never changed by search / sort
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  // the movie waiting for the "are you sure?" popup (null = no popup)
  movieToDelete: Movie | null = null;

  searchText: string = '';       // what the admin typed in the search box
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

  // just the rows for the current page
  get pagedMovies(): Movie[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredMovies.slice(start, start + this.pageSize);
  }

  changePage(step: number): void {
    this.page += step;
  }

  loadMovies(): void {
    // spinner only the first time, when we reload after an action the old table stays until the new one arrives
    this.isLoading = this.movies.length === 0;
    this.movieService.getAllMovies().subscribe({
      next: (data) => {
        this.movies = data;
        this.isLoading = false;
        // if we deleted the last row of the last page, go back one page
        if (this.page > this.totalPages) {
          this.page = this.totalPages;
        }
      },
      error: () => {
        this.errorMessage = 'Unable to load movies';
        this.isLoading = false;
      }
    });
  }

  // edit opens the same add form but in edit mode
  editMovie(movieId: number): void {
    this.router.navigate(['/admin/edit/Movie', movieId]);
  }

  // delete button only opens the popup, the real delete happens on "Yes, Delete"
  askDelete(movie: Movie): void {
    this.movieToDelete = movie;
  }

  cancelDelete(): void {
    this.movieToDelete = null;
  }

  deleteMovie(movieId: number): void {
    this.movieToDelete = null;
    this.movieService.deleteMovie(movieId).subscribe({
      next: () => {
        this.successMessage = 'Movie deleted successfully';
        this.errorMessage = '';
        this.loadMovies();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Unable to delete movie';
        this.successMessage = '';
      }
    });
  }
}
