package com.adway.todoapp.repository;

import com.adway.todoapp.entity.Todo;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {

    // Custom method to search for To-Dos by title (case-insensitive) with pagination
    Page<Todo> findByTitleContainingIgnoreCase(String title, Pageable pageable);

}