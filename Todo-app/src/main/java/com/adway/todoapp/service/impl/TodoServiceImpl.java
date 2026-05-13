package com.adway.todoapp.service.impl;

import com.adway.todoapp.dto.TodoRequest;
import com.adway.todoapp.dto.TodoResponse;
import com.adway.todoapp.entity.Todo;
import com.adway.todoapp.exception.ResourceNotFoundException;
import com.adway.todoapp.repository.TodoRepository;
import com.adway.todoapp.service.TodoService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class TodoServiceImpl implements TodoService {

    private final TodoRepository todoRepository;

    @Override
    public Page<TodoResponse> getAllTodos(String search, int page, int size, String sortBy) {
        log.info("Fetching todos - page: {}, size: {}, search: {}", page, size, search);
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());

        Page<Todo> todoPage;
        if (search != null && !search.trim().isEmpty()) {
            todoPage = todoRepository.findByTitleContainingIgnoreCase(search, pageable);
        } else {
            todoPage = todoRepository.findAll(pageable);
        }

        return todoPage.map(this::mapToResponse);
    }

    @Override
    public TodoResponse getTodoById(Long id) {
        log.info("Fetching todo with id: {}", id);
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Todo not found with id: " + id));
        return mapToResponse(todo);
    }

    @Override
    @Transactional
    public TodoResponse createTodo(TodoRequest request) {
        log.info("Creating new todo with title: {}", request.getTitle());
        Todo todo = Todo.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .dueDate(request.getDueDate())
                .completed(false) // default state
                .build();

        Todo savedTodo = todoRepository.save(todo);
        return mapToResponse(savedTodo);
    }

    @Override
    @Transactional
    public TodoResponse updateTodo(Long id, TodoRequest request) {
        log.info("Updating todo with id: {}", id);
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Todo not found with id: " + id));

        todo.setTitle(request.getTitle());
        todo.setDescription(request.getDescription());
        todo.setDueDate(request.getDueDate());

        Todo updatedTodo = todoRepository.save(todo);
        return mapToResponse(updatedTodo);
    }

    @Override
    @Transactional
    public void deleteTodo(Long id) {
        log.info("Deleting todo with id: {}", id);
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Todo not found with id: " + id));
        todoRepository.delete(todo);
    }

    @Override
    @Transactional
    public TodoResponse toggleCompletion(Long id) {
        log.info("Toggling completion status for todo id: {}", id);
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Todo not found with id: " + id));

        todo.setCompleted(!todo.isCompleted());
        Todo updatedTodo = todoRepository.save(todo);
        return mapToResponse(updatedTodo);
    }

    // Helper method to convert Entity to DTO
    private TodoResponse mapToResponse(Todo todo) {
        return TodoResponse.builder()
                .id(todo.getId())
                .title(todo.getTitle())
                .description(todo.getDescription())
                .completed(todo.isCompleted())
                .dueDate(todo.getDueDate())
                .createdAt(todo.getCreatedAt())
                .updatedAt(todo.getUpdatedAt())
                .build();
    }
}