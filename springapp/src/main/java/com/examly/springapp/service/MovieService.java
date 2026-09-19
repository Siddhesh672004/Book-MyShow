package com.examly.springapp.service;

import java.util.List;

import com.examly.springapp.entity.Movie;

// interface = just the list of what we can do with movies, MovieServiceImpl has the actual code
public interface MovieService {

    // Day 17 ==============================================
    Movie addMovie(Movie movie);
    Movie updateMovieById(long movieId, Movie movie);

    // Day 18 ===============================================
    List<Movie> getAllMovies();
    Movie getMovieById(long movieId);
    boolean deleteMovieById(long movieId);

}
