import React, { useEffect } from 'react';
import { useTodos } from '../context/TodoContext';
import TodoForm from '../components/todo/TodoForm';
import TodoList from '../components/todo/TodoList'; // ADD THIS IMPORT

const Home = () => {
  const { fetchTodos } = useTodos();

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Tasks</h1>
        <p className="text-gray-500 dark:text-gray-400">Manage your daily goals and stay productive.</p>
      </div>

      <TodoForm />
      
      {/* REPLACE THE PLACEHOLDER WITH THE ACTUAL LIST */}
      <TodoList /> 
      
    </div>
  );
};

export default Home;