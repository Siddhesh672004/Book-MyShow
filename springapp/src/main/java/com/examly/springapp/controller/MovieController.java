package com.examly.springapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.entity.Movie;
import com.examly.springapp.service.MovieService;

@RestController
public class MovieController {

    private MovieService movieService;

    public MovieController(MovieService movieService) {
        this.movieService = movieService;
    }

    @PostMapping("/api/movie")
    public ResponseEntity<?> addMovie(@RequestBody Movie movie) {
        return ResponseEntity.status(201).body(movieService.addMovie(movie));
    }

    @PutMapping("/api/movie/{movieId}")
    public ResponseEntity<?> updateMovieById(@PathVariable long movieId, @RequestBody Movie movie) {
        return ResponseEntity.status(200).body(movieService.updateMovieById(movieId, movie));
    }

    @GetMapping("/api/movie")
    public ResponseEntity<?> getAllMovies() {
        return ResponseEntity.status(200).body(movieService.getAllMovies());
    }

    @GetMapping("/api/movie/{movieId}")
    public ResponseEntity<?> getMovieById(@PathVariable long movieId) {
        return ResponseEntity.status(200).body(movieService.getMovieById(movieId));
    }

    @DeleteMapping("/api/movie/{movieId}")
    public ResponseEntity<?> deleteMovieById(@PathVariable long movieId) {
        return ResponseEntity.status(200).body(movieService.deleteMovieById(movieId));
    }
}
