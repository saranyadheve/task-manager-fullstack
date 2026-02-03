import React, { useState } from 'react';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [loading, setLoading] = useState(false);

  const handleToggleComplete = async () => {
    setLoading(true);
    try {
      await onUpdate(task._id, { completed: !task.completed });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveEdit = async () => {
    if (!editText.trim()) return;
    setLoading(true);
    try {
      await onUpdate(task._id, { text: editText });
      setIsEditing(false);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setLoading(true);
      try {
        await onDelete(task._id);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className={`rounded-2xl p-6 border-2 shadow-lg hover:shadow-xl transition-all duration-300 ${ task.completed ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-300' : 'bg-gradient-to-r from-white to-blue-50 border-blue-200 hover:border-blue-300'}`}>
      <div className="flex items-center gap-4">
        {/* Checkbox with custom styling */}
        <label className="flex items-center cursor-pointer group">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggleComplete}
            disabled={loading}
            className="sr-only"
          />
          <div className={`w-6 h-6 rounded-lg border-2 transition-all duration-300 flex items-center justify-center ${ task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 group-hover:border-green-500'}`}>
            {task.completed && (
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"></path>
              </svg>
            )}
          </div>
        </label>

        {/* Task content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="w-full px-4 py-3 border-2 border-blue-400 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition font-medium"
              placeholder="Edit your task..."
              autoFocus
            />
          ) : (
            <p className={`text-lg break-words font-medium transition-all duration-300 ${ task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
              {task.text}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 flex-shrink-0">
          {isEditing ? (
            <>
              <button
                onClick={handleSaveEdit}
                disabled={loading}
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-gray-400 disabled:to-gray-400 text-white px-4 py-2 rounded-lg text-sm font-bold transition duration-200 transform hover:shadow-lg active:scale-95 flex items-center gap-1"
              >
                ✓ Save
              </button>
              <button
                onClick={handleCancelEdit}
                disabled={loading}
                className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-bold transition duration-200 transform hover:shadow-lg active:scale-95"
              >
                ✕ Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                disabled={loading || task.completed}
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-400 text-white px-4 py-2 rounded-lg text-sm font-bold transition duration-200 transform hover:shadow-lg active:scale-95 flex items-center gap-1"
              >
                ✏️ Edit
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-gray-400 disabled:to-gray-400 text-white px-4 py-2 rounded-lg text-sm font-bold transition duration-200 transform hover:shadow-lg active:scale-95 flex items-center gap-1"
              >
                🗑️ Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
