import React, { createContext, useState, useContext, useCallback } from 'react';
import { todoService } from '../api/todoservices';

const TodoContext = createContext();

export const useTodos = () => useContext(TodoContext);

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all todos
  const fetchTodos = useCallback(async (search = '') => {
    setLoading(true);
    setError(null);
    try {
      // The backend returns { success, message, data: { content: [...] } }
      const response = await todoService.getAllTodos(search);
      setTodos(response.data.content || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  }, []);

  // Add a new todo
  const addTodo = async (todoData) => {
    try {
      const response = await todoService.createTodo(todoData);
      setTodos(prev => [response.data, ...prev]);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add todo');
      throw err;
    }
  };

  // Update a todo
  const updateTodo = async (id, todoData) => {
    try {
      const response = await todoService.updateTodo(id, todoData);
      setTodos(prev => prev.map(todo => (todo.id === id ? response.data : todo)));
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update todo');
      throw err;
    }
  };

  // Toggle completion
  const toggleTodo = async (id) => {
    try {
      const response = await todoService.toggleCompletion(id);
      setTodos(prev => prev.map(todo => (todo.id === id ? response.data : todo)));
    } catch (err) {
      setError('Failed to toggle status');
    }
  };

  // Delete a todo
  const deleteTodo = async (id) => {
    try {
      await todoService.deleteTodo(id);
      setTodos(prev => prev.filter(todo => todo.id !== id));
    } catch (err) {
      setError('Failed to delete todo');
      throw err;
    }
  };

  return (
    <TodoContext.Provider value={{
      todos, loading, error, 
      fetchTodos, addTodo, updateTodo, toggleTodo, deleteTodo
    }}>
      {children}
    </TodoContext.Provider>
  );
};