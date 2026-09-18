package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.entity.Movie;

// JpaRepository<Movie, Long> already gives us save, findAll, findById, existsById, deleteById...
// so there's nothing to write here, spring makes the class at runtime
@Repository
public interface MovieRepo extends JpaRepository<Movie, Long> {

}
