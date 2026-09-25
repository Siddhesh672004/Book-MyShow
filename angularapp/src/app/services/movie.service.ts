import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movie } from '../models/movie.model';
import { environment } from '../../environments/environment';

// all the movie api calls live here, components just call these methods and subscribe
@Injectable({
  providedIn: 'root'
})
export class MovieService {

  public baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  addMovie(movie: Movie): Observable<Movie> {
    return this.http.post<Movie>(this.baseUrl + '/movie', movie);
  }

  getAllMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(this.baseUrl + '/movie');
  }

  getMovieById(movieId: number): Observable<Movie> {
    return this.http.get<Movie>(this.baseUrl + '/movie/' + movieId);
  }

  updateMovie(movieId: number, movie: Movie): Observable<Movie> {
    return this.http.put<Movie>(this.baseUrl + '/movie/' + movieId, movie);
  }

  deleteMovie(movieId: number): Observable<boolean> {
    return this.http.delete<boolean>(this.baseUrl + '/movie/' + movieId);
  }
}
