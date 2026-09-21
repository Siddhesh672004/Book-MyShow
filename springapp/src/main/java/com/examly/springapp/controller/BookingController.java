package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.entity.Booking;
import com.examly.springapp.service.BookingService;

@RestController
@RequestMapping("/api/booking")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    // body: { "seatCount": 2, "movie": { "movieId": 1 }, "user": { "userId": 1 } }
    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody Booking booking) {
        return ResponseEntity.status(201).body(bookingService.createBooking(booking));
    }

    @GetMapping("/{bookingId}")
    public ResponseEntity<?> getBookingById(@PathVariable Long bookingId) {
        return ResponseEntity.status(200).body(bookingService.getBookingById(bookingId));
    }

    @GetMapping
    public ResponseEntity<?> getAllBookings() {
        return ResponseEntity.status(200).body(bookingService.getAllBookings());
    }

    // admin approve / reject -> body: { "status": "APPROVED" }
    @PutMapping("/{bookingId}")
    public ResponseEntity<?> updateBooking(@PathVariable Long bookingId, @RequestBody Booking booking) {
        return ResponseEntity.status(200).body(bookingService.updateBooking(bookingId, booking));
    }

    @DeleteMapping("/{bookingId}")
    public ResponseEntity<?> deleteBooking(@PathVariable Long bookingId) {
        return ResponseEntity.status(200).body(bookingService.deleteBooking(bookingId));
    }

    @GetMapping("/movie/{movieId}")
    public ResponseEntity<?> getBookingsByMovieId(@PathVariable Long movieId) {
        return ResponseEntity.status(200).body(bookingService.getBookingsByMovieId(movieId));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getBookingsByUserId(@PathVariable Integer userId) {
        return ResponseEntity.status(200).body(bookingService.getBookingsByUserId(userId));
    }
}
