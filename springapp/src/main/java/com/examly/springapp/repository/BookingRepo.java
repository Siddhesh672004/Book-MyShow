package com.examly.springapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.entity.Booking;

@Repository
public interface BookingRepo extends JpaRepository<Booking, Long> {

    // spring reads the method name and writes the sql itself
    // findBy + Movie + MovieId  ->  "where movie_id = ?"
    List<Booking> findByMovieMovieId(Long movieId);

    // findBy + User + UserId  ->  "where user_id = ?"
    List<Booking> findByUserUserId(Integer userId);

}
