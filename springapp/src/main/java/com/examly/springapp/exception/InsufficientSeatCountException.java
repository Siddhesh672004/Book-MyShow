package com.examly.springapp.exception;

// day 22 -> thrown when someone asks for more seats than the movie has left
public class InsufficientSeatCountException extends RuntimeException {

    public InsufficientSeatCountException(String message) {
        super(message);
    }
}
