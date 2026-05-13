import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { useTodos } from '../../context/TodoContext';
import TodoCard from './TodoCard';

const TodoList = () => {
  const { todos, loading } = useTodos();
  const [filter, setFilter] = useState('ALL'); // ALL, PENDING, COMPLETED
  const [searchQuery, setSearchQuery] = useState('');

  // Apply filters and search client-side for snappy UI
  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         (todo.description && todo.description.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (filter === 'COMPLETED') return matchesSearch && todo.completed;
    if (filter === 'PENDING') return matchesSearch && !todo.completed;
    return matchesSearch;
  });

  if (loading && todos.length === 0) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 mt-8">
      {/* Controls: Search and Filters */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        
        {/* Search Bar */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
          {['ALL', 'PENDING', 'COMPLETED'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md capitalize transition-all ${
                filter === f 
                  ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-white shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {f.toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* The List Layout */}
      <div className="flex flex-col gap-3">
        <AnimatePresence mode='popLayout'>
          {filteredTodos.length > 0 ? (
            filteredTodos.map((todo) => (
              <TodoCard key={todo.id} todo={todo} />
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="text-center py-12 text-gray-500 dark:text-gray-400 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl"
            >
              {searchQuery ? 'No tasks match your search.' : 'No tasks found. Add one above!'}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TodoList;