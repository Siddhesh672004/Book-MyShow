package com.examly.springapp.service;

import java.util.List;

import com.examly.springapp.entity.Booking;

// what we can do with bookings, BookingServiceImpl has the actual code
public interface BookingService {

    // day 21 methods
    Booking createBooking(Booking booking);

    Booking getBookingById(Long bookingId);

    List<Booking> getAllBookings();

    boolean deleteBooking(Long bookingId);

    // day 23 / 24
    List<Booking> getBookingsByMovieId(Long movieId);

    List<Booking> getBookingsByUserId(Integer userId);

    // admin approve / reject (day 32)
    Booking updateBooking(Long bookingId, Booking booking);
}
