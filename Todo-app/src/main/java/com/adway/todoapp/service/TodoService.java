package com.adway.todoapp.service;

import com.adway.todoapp.dto.TodoRequest;
import com.adway.todoapp.dto.TodoResponse;
import org.springframework.data.domain.Page;

public interface TodoService {

    Page<TodoResponse> getAllTodos(String search, int page, int size, String sortBy);

    TodoResponse getTodoById(Long id);

    TodoResponse createTodo(TodoRequest request);

    TodoResponse updateTodo(Long id, TodoRequest request);

    void deleteTodo(Long id);

    TodoResponse toggleCompletion(Long id);
}