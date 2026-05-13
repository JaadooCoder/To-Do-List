import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Trash2, Edit2, Check, X, Clock } from 'lucide-react';
import { useTodos } from '../../context/TodoContext';
import ConfirmModal from '../common/ConfirmModal';
import toast from 'react-hot-toast';

const TodoCard = ({ todo }) => {
  const { toggleTodo, deleteTodo, updateTodo } = useTodos();
  
  // Local state for edit mode
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc] = useState(todo.description || '');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleSave = async () => {
    if (!editTitle.trim()) {
      toast.error('Title cannot be empty');
      return;
    }
    try {
      await updateTodo(todo.id, { ...todo, title: editTitle, description: editDesc });
      setIsEditing(false);
      toast.success('Task updated!');
    } catch (e) {
      toast.error('Failed to update task');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTodo(todo.id);
      toast.success('Task deleted');
    } catch (e) {
      // Error handled by context
    }
  };

  return (
    <>
      <motion.div 
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className={`p-4 rounded-xl border transition-colors ${
          todo.completed 
            ? 'bg-gray-50/50 border-gray-200 dark:bg-gray-800/50 dark:border-gray-700' 
            : 'bg-white border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700'
        }`}
      >
        {isEditing ? (
          // --- EDIT MODE ---
          <div className="flex flex-col gap-3">
            <input 
              type="text" 
              value={editTitle} 
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full px-3 py-2 rounded border dark:border-gray-600 bg-transparent dark:text-white"
            />
            <input 
              type="text" 
              value={editDesc} 
              onChange={(e) => setEditDesc(e.target.value)}
              className="w-full px-3 py-2 rounded border dark:border-gray-600 bg-transparent dark:text-gray-300 text-sm"
              placeholder="Description..."
            />
            <div className="flex justify-end gap-2 mt-2">
              <button onClick={() => setIsEditing(false)} className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-4 h-4" /></button>
              <button onClick={handleSave} className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg"><Check className="w-4 h-4" /></button>
            </div>
          </div>
        ) : (
          // --- VIEW MODE ---
          <div className="flex items-start gap-4">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              className="mt-1.5 w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            
            <div className="flex-1 min-w-0">
              <h3 className={`font-semibold text-lg truncate ${todo.completed ? 'text-gray-400 line-through' : 'text-gray-900 dark:text-white'}`}>
                {todo.title}
              </h3>
              
              {todo.description && (
                <p className={`text-sm mt-1 break-words ${todo.completed ? 'text-gray-400' : 'text-gray-600 dark:text-gray-400'}`}>
                  {todo.description}
                </p>
              )}

              {todo.dueDate && (
                <div className={`flex items-center gap-1.5 mt-3 text-xs font-medium ${todo.completed ? 'text-gray-400' : 'text-blue-600 dark:text-blue-400'}`}>
                  <Clock className="w-3.5 h-3.5" />
                  <span>Due: {format(new Date(todo.dueDate), 'MMM d, yyyy h:mm a')}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1 opacity-0 hover:opacity-100 focus-within:opacity-100 sm:opacity-100 transition-opacity">
              <button onClick={() => setIsEditing(true)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                <Edit2 className="w-4 h-4" />
              </button>
              <button onClick={() => setShowDeleteModal(true)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </motion.div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Task"
        message={`Are you sure you want to delete "${todo.title}"? This action cannot be undone.`}
      />
    </>
  );
};

export default TodoCard;