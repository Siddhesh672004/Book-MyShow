import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';

// one form for both "add movie" and "edit movie"
@Component({
  selector: 'app-adminaddmovie',
  templateUrl: './adminaddmovie.component.html',
  styleUrls: ['./adminaddmovie.component.css']
})
export class AdminaddmovieComponent implements OnInit {

  // null for the numbers so the boxes start empty instead of showing 0
  movie: Movie = { title: '', genre: '', duration: null, price: null, availableSeats: null };
  isEditing: boolean = false;
  errorMessage: string = '';
  showModal: boolean = false;
  isLoading: boolean = false;   // true while the old movie details are loading (edit mode)
  isSaving: boolean = false;    // true while the save request is going on

  constructor(private movieService: MovieService, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    // edit url looks like /admin/edit/Movie/5 -> if there's an id, we're in edit mode
    const movieId = this.route.snapshot.paramMap.get('movieId');
    if (movieId) { 
      this.isEditing = true;
      this.loadMovie(Number(movieId));
    }
  }

  // fills the form with the movie we're editing
  loadMovie(movieId: number): void {
    this.isLoading = true;
    this.movieService.getMovieById(movieId).subscribe({
      next: (data) => {
        this.movie = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load movie details';
        this.isLoading = false;
      }
    });
  }

  addOrUpdateMovie(): void {
    this.errorMessage = '';
    this.isSaving = true;

    if (this.isEditing && this.movie.movieId) {
      this.movieService.updateMovie(this.movie.movieId, this.movie).subscribe({
        next: () => {
          this.isSaving = false;
          this.showModal = true;
        },
        error: () => {
          this.isSaving = false;
          this.errorMessage = 'Unable to update movie';
        }
      });
    } else {
      this.movieService.addMovie(this.movie).subscribe({
        next: () => {
          this.isSaving = false;
          this.showModal = true;
        },
        error: () => {
          this.isSaving = false;
          this.errorMessage = 'Unable to add movie';
        }
      });
    }
  }

  // OK on the success popup -> back to the movie list
  closeModal(): void {
    this.showModal = false;
    this.router.navigate(['/admin/view/Movies']);
  }
}
