package com.examly.springapp.exception;

// thrown when we look for a movie id that isn't in the db -> becomes a 404
public class MovieNotFoundException extends RuntimeException {

    public MovieNotFoundException(String message) {
        super(message);
    }
}
