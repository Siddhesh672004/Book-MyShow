package com.examly.springapp.exception;

// day 23 -> thrown when we look for a booking id that isn't in the db -> becomes a 404
public class BookingNotFoundException extends RuntimeException {

    public BookingNotFoundException(String message) {
        super(message);
    }
}
