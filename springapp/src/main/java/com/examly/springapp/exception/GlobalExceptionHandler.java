package com.examly.springapp.exception;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

// catches exceptions from all controllers and sends { "message": "..." }
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler({ IllegalArgumentException.class, InsufficientSeatCountException.class })
    public ResponseEntity<?> handleBadRequest(RuntimeException e) {
        return ResponseEntity.status(400).body(Map.of("message", e.getMessage()));
    }

    @ExceptionHandler({ MovieNotFoundException.class, BookingNotFoundException.class })
    public ResponseEntity<?> handleNotFound(RuntimeException e) {
        return ResponseEntity.status(404).body(Map.of("message", e.getMessage()));
    }

    // wrong email or password at login
    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<?> handleBadLogin(BadCredentialsException e) {
        return ResponseEntity.status(401).body(Map.of("message", "Invalid email or password"));
    }
}
