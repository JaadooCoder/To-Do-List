import React, { useState } from 'react';
import { useTodos } from '../../context/TodoContext';
import toast from 'react-hot-toast';
import { PlusCircle } from 'lucide-react';

const TodoForm = () => {
  const { addTodo } = useTodos();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!title.trim()) {
      toast.error("Title is required!");
      return;
    }

    setIsSubmitting(true);
    try {
      // Convert HTML datetime-local string to ISO 8601 for Spring Boot
      // Send the raw local datetime string exactly as the input provides it
      const formattedDate = dueDate ? dueDate : null;

      await addTodo({
        title,
        description,
        dueDate: formattedDate
      });

      toast.success('Task added successfully!');
      
      // Reset form
      setTitle('');
      setDescription('');
      setDueDate('');
    } catch (error) {
      toast.error('Failed to add task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
      <div className="space-y-4">
        {/* Title Input */}
        <div>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-900 border-none focus:ring-2 focus:ring-blue-500 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none transition-colors"
            disabled={isSubmitting}
          />
        </div>
        
        {/* Secondary Inputs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Add a short description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg text-sm bg-gray-50 dark:bg-gray-900 border-none focus:ring-2 focus:ring-blue-500 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none transition-colors"
            disabled={isSubmitting}
          />
          <input
            type="datetime-local"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="px-4 py-2 rounded-lg text-sm bg-gray-50 dark:bg-gray-900 border-none focus:ring-2 focus:ring-blue-500 dark:text-white text-gray-700 outline-none transition-colors"
            disabled={isSubmitting}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </form>
  );
};

export default TodoForm;