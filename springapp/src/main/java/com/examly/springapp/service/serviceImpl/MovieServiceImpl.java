package com.examly.springapp.service.serviceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.entity.Movie;
import com.examly.springapp.exception.MovieNotFoundException;
import com.examly.springapp.repository.BookingRepo;
import com.examly.springapp.repository.MovieRepo;
import com.examly.springapp.service.MovieService;

@Service
public class MovieServiceImpl implements MovieService {

    @Autowired
    private MovieRepo movieRepo;

    @Autowired
    private BookingRepo bookingRepo;

    @Override
    public Movie addMovie(Movie movie) {
        return movieRepo.save(movie);
    }

    @Override
    public Movie updateMovieById(long movieId, Movie movie) {
        if (!movieRepo.existsById(movieId)) {
            throw new MovieNotFoundException("Movie with ID: " + movieId + " not found.");
        }
        movie.setMovieId(movieId);
        return movieRepo.save(movie);
    }

    @Override
    public List<Movie> getAllMovies() {
        return movieRepo.findAll();
    }

    @Override
    public Movie getMovieById(long movieId) {
        return movieRepo.findById(movieId)
                .orElseThrow(() -> new MovieNotFoundException("Movie with ID: " + movieId + " not found."));
    }

    @Override
    public boolean deleteMovieById(long movieId) {
        if (!movieRepo.existsById(movieId)) {
            throw new MovieNotFoundException("Movie with ID: " + movieId + " not found.");
        }
        // delete this movie's bookings first, otherwise mysql blocks it (foreign key)
        bookingRepo.deleteAll(bookingRepo.findByMovieMovieId(movieId));
        movieRepo.deleteById(movieId);
        return true;
    }
}
