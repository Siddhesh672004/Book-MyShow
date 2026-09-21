package com.examly.springapp.service.serviceImpl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.examly.springapp.entity.Booking;
import com.examly.springapp.entity.Movie;
import com.examly.springapp.entity.User;
import com.examly.springapp.exception.BookingNotFoundException;
import com.examly.springapp.exception.InsufficientSeatCountException;
import com.examly.springapp.exception.MovieNotFoundException;
import com.examly.springapp.repository.BookingRepo;
import com.examly.springapp.repository.MovieRepo;
import com.examly.springapp.repository.UserRepo;
import com.examly.springapp.service.BookingService;

@Service
public class BookingServiceImpl implements BookingService {

    @Autowired
    private BookingRepo bookingRepo;

    @Autowired
    private MovieRepo movieRepo;

    @Autowired
    private UserRepo userRepo;

    // @Transactional -> seat update and booking save happen together or not at all
    @Override
    @Transactional
    public Booking createBooking(Booking booking) {
        Movie movie = movieRepo.findById(booking.getMovie().getMovieId())
                .orElseThrow(() -> new MovieNotFoundException("Movie not found"));
        User user = userRepo.findById(booking.getUser().getUserId())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (booking.getSeatCount() < 1) {
            throw new IllegalArgumentException("Please book at least 1 seat");
        }
        if (booking.getSeatCount() > movie.getAvailableSeats()) {
            throw new InsufficientSeatCountException("Only " + movie.getAvailableSeats() + " seats left for " + movie.getTitle());
        }

        movie.setAvailableSeats(movie.getAvailableSeats() - booking.getSeatCount());
        movieRepo.save(movie);

        booking.setMovie(movie);
        booking.setUser(user);
        booking.setTotalCost(booking.getSeatCount() * movie.getPrice());
        booking.setStatus("PENDING");
        booking.setBookingDate(LocalDate.now().toString());
        return bookingRepo.save(booking);
    }

    @Override
    public Booking getBookingById(Long bookingId) {
        return bookingRepo.findById(bookingId)
                .orElseThrow(() -> new BookingNotFoundException("Booking with ID: " + bookingId + " not found."));
    }

    @Override
    public List<Booking> getAllBookings() {
        return bookingRepo.findAll();
    }

    // user cancels a ticket -> seats go back (rejected ones already got them back)
    @Override
    public boolean deleteBooking(Long bookingId) {
        Booking booking = getBookingById(bookingId);
        if (!"REJECTED".equals(booking.getStatus())) {
            giveSeatsBack(booking);
        }
        bookingRepo.delete(booking);
        return true;
    }

    @Override
    public List<Booking> getBookingsByMovieId(Long movieId) {
        return bookingRepo.findByMovieMovieId(movieId);
    }

    @Override
    public List<Booking> getBookingsByUserId(Integer userId) {
        return bookingRepo.findByUserUserId(userId);
    }

    // admin approves or rejects, only a PENDING booking can be changed
    @Override
    public Booking updateBooking(Long bookingId, Booking booking) {
        Booking existing = getBookingById(bookingId);
        if (!"PENDING".equals(existing.getStatus())) {
            throw new IllegalArgumentException("This booking is already " + existing.getStatus());
        }
        if ("REJECTED".equals(booking.getStatus())) {
            giveSeatsBack(existing);
        }
        existing.setStatus(booking.getStatus());
        return bookingRepo.save(existing);
    }

    private void giveSeatsBack(Booking booking) {
        Movie movie = booking.getMovie();
        movie.setAvailableSeats(movie.getAvailableSeats() + booking.getSeatCount());
        movieRepo.save(movie);
    }
}
