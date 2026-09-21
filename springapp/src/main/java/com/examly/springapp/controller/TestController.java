package com.examly.springapp.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.entity.Movie;

// day 15 + 16 -> just to check the app is running
@RestController
public class TestController {

    @GetMapping("/api/test/welcome")
    public String welcome() {
        return "Welcome to the Movie Booking Application";
    }

    @GetMapping("/api/test/movie")
    public List<Movie> getTestMovies() {
        List<Movie> movies = new ArrayList<>();
        movies.add(new Movie(1L, "Inception", 148, "Sci-Fi", 250, 100));
        movies.add(new Movie(2L, "Interstellar", 169, "Sci-Fi", 300, 100));
        movies.add(new Movie(3L, "3 Idiots", 170, "Comedy", 200, 100));
        return movies;
    }
}
