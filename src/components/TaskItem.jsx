import React from 'react';

function TaskItem({ task, onToggleCompleted, onDeleteTask }) {
  // Format creation date beautifully
  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const priorityClassMap = {
    Low: 'badge-low',
    Medium: 'badge-medium',
    High: 'badge-high',
  };

  return (
    <li className={`task-item ${task.completed ? 'task-completed' : ''}`}>
      <div className="task-item-content">
        <label className="custom-checkbox">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleCompleted(task.id)}
            id={`task-check-${task.id}`}
          />
          <span className="checkbox-checkmark"></span>
        </label>
        
        <div className="task-details">
          <span className="task-text">{task.text}</span>
          <div className="task-tags">
            <span className={`badge ${priorityClassMap[task.priority] || 'badge-medium'}`}>
              {task.priority}
            </span>
            {task.completed && (
              <span className="badge badge-completed">Completed</span>
            )}
            <span className="task-date">{formatDate(task.createdAt)}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => onDeleteTask(task.id)}
        className="btn-delete"
        title="Delete task"
        id={`task-delete-btn-${task.id}`}
        type="button"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          <line x1="10" y1="11" x2="10" y2="17"></line>
          <line x1="14" y1="11" x2="14" y2="17"></line>
        </svg>
      </button>
    </li>
  );
}

export default TaskItem;
