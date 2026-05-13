package com.adway.todoapp.controller;

import com.adway.todoapp.dto.ApiResponse;
import com.adway.todoapp.dto.TodoRequest;
import com.adway.todoapp.dto.TodoResponse;
import com.adway.todoapp.service.TodoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/todos")
@RequiredArgsConstructor
public class TodoController {

    private final TodoService todoService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<TodoResponse>>> getAllTodos(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy) {

        Page<TodoResponse> todos = todoService.getAllTodos(search, page, size, sortBy);
        return ResponseEntity.ok(new ApiResponse<>(true, "Fetched successfully", todos));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TodoResponse>> getTodoById(@PathVariable Long id) {
        TodoResponse todo = todoService.getTodoById(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Fetched successfully", todo));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<TodoResponse>> createTodo(@Valid @RequestBody TodoRequest request) {
        TodoResponse createdTodo = todoService.createTodo(request);
        return new ResponseEntity<>(new ApiResponse<>(true, "Created successfully", createdTodo), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<TodoResponse>> updateTodo(
            @PathVariable Long id,
            @Valid @RequestBody TodoRequest request) {

        TodoResponse updatedTodo = todoService.updateTodo(id, request);
        return ResponseEntity.ok(new ApiResponse<>(true, "Updated successfully", updatedTodo));
    }

    @PatchMapping("/{id}/toggle")
    public ResponseEntity<ApiResponse<TodoResponse>> toggleCompletion(@PathVariable Long id) {
        TodoResponse toggledTodo = todoService.toggleCompletion(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Status toggled successfully", toggledTodo));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTodo(@PathVariable Long id) {
        todoService.deleteTodo(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Deleted successfully", null));
    }
}