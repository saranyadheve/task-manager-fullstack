import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onUpdate, onDelete }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300 animate-slide-up">
        <p className="text-5xl mb-3">📭</p>
        <p className="text-gray-600 text-lg font-medium">No tasks yet. Create your first task!</p>
        <p className="text-gray-400 text-sm mt-2">Let's get started and boost your productivity! 🚀</p>
      </div>
    );
  }

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200 shadow-lg animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-gray-700 font-bold text-lg">📊 Progress Tracker</p>
            <p className="text-gray-600 text-sm mt-1">
              <span className="font-bold text-blue-600">{completedCount}</span> of <span className="font-bold">{tasks.length}</span> tasks completed
            </p>
          </div>
          <div className="text-3xl font-black bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            {progressPercent}%
          </div>
        </div>
        <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
          <div
            className="h-3 rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-green-400 to-blue-500 shadow-lg"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-xs text-gray-600 mt-3 font-medium">
          {completedCount === 0 && '🎯 Start completing tasks to see progress'}
          {completedCount > 0 && completedCount < tasks.length && '💪 Keep going! You\'re on a roll'}
          {completedCount === tasks.length && '🎉 Amazing! All tasks completed!'}
        </p>
      </div>

      <div className="space-y-3">
        {tasks.map((task, index) => (
          <div key={task._id} style={{ animationDelay: `${index * 50}ms` }} className="animate-slide-up">
            <TaskItem
              task={task}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
