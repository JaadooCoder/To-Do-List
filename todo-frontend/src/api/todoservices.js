import api from './axios';

export const todoService = {
  // Get all todos with optional search, pagination, and sorting
  getAllTodos: async (search = '', page = 0, size = 50, sortBy = 'createdAt') => {
    const response = await api.get('', {
      params: { search, page, size, sortBy }
    });
    return response.data; // Returns the ApiResponse wrapper from backend
  },

  // Create a new todo
  createTodo: async (todoData) => {
    const response = await api.post('', todoData);
    return response.data;
  },

  // Update a todo
  updateTodo: async (id, todoData) => {
    const response = await api.put(`/${id}`, todoData);
    return response.data;
  },

  // Toggle completion status
  toggleCompletion: async (id) => {
    const response = await api.patch(`/${id}/toggle`);
    return response.data;
  },

  // Delete a todo
  deleteTodo: async (id) => {
    const response = await api.delete(`/${id}`);
    return response.data;
  }
};