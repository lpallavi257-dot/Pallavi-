import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleCompleted, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <svg className="empty-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 7.24a1 1 0 0 0-.29-.71l-4.24-4.24a1 1 0 0 0-.71-.29H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7.24zM16 4l3 3h-3V4zM4 20V4h10v5a1 1 0 0 0 1 1h5v10H4z"/>
          <path d="M8 12h8v2H8zm0 4h8v2H8z"/>
        </svg>
        <p className="empty-text">No tasks found</p>
        <p className="empty-subtext">Add a new task or change your filter options to get started!</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleCompleted={onToggleCompleted}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
