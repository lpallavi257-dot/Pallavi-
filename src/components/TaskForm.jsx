import React, { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [taskText, setTaskText] = useState('');
  const [priority, setPriority] = useState('Medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;

    onAddTask({
      text: taskText.trim(),
      priority: priority,
    });

    setTaskText('');
    setPriority('Medium');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="input-group">
          <input
            id="task-input-field"
            type="text"
            className="task-input"
            placeholder="Type a new task and press Enter..."
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            maxLength={100}
            autoFocus
            required
          />
        </div>
        <select
          id="task-priority-select"
          className="select-priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>
        <button id="task-add-button" type="submit" className="btn-add">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 4.16669V15.8334" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M4.16669 10H15.8334" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Add Task
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
