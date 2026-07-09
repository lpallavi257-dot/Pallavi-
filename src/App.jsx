import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import TaskList from './components/TaskList';

function App() {
  // Load tasks from localStorage on initialization
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('tasks');
      return savedTasks ? JSON.parse(savedTasks) : [
        {
          id: 'initial-1',
          text: 'Welcome to TaskSphere! Try creating a new task.',
          completed: false,
          priority: 'Low',
          createdAt: Date.now() - 3600000 * 2 // 2 hours ago
        },
        {
          id: 'initial-2',
          text: 'Mark this task as completed to see the progress bar update.',
          completed: true,
          priority: 'Medium',
          createdAt: Date.now() - 3600000 // 1 hour ago
        }
      ];
    } catch (e) {
      console.error('Failed to load tasks from localStorage', e);
      return [];
    }
  });

  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Sync tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Handler to add a new task
  const handleAddTask = ({ text, priority }) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      completed: false,
      priority,
      createdAt: Date.now(),
    };
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  // Handler to toggle task completion status
  const handleToggleCompleted = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Handler to delete a task
  const handleDeleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  // Handler to clear completed tasks
  const handleClearCompleted = () => {
    setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
  };

  // Filter and search tasks logic
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === 'All' ||
      (filter === 'Active' && !task.completed) ||
      (filter === 'Completed' && task.completed);

    const matchesSearch = task.text
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Calculate statistics
  const totalTasks = tasks.length;
  const completedTasksCount = tasks.filter((task) => task.completed).length;
  const completionPercentage =
    totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-logo">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
          <span className="app-title">TaskSphere</span>
        </div>
        <p className="app-subtitle">Organize your daily tasks beautifully</p>
      </header>

      {/* Progress Section */}
      <section className="stats-section">
        <div className="stats-summary">
          <span className="stats-label">Completion Progress</span>
          <span className="stats-count">
            {completedTasksCount} of {totalTasks} tasks ({completionPercentage}%)
          </span>
        </div>
        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-bar"
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
      </section>

      {/* Form Component */}
      <TaskForm onAddTask={handleAddTask} />

      {/* Filter Component */}
      <TaskFilter
        currentFilter={filter}
        onFilterChange={setFilter}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      {/* Task List Component */}
      <main>
        <TaskList
          tasks={filteredTasks}
          onToggleCompleted={handleToggleCompleted}
          onDeleteTask={handleDeleteTask}
        />
      </main>

      {/* Clear Completed Action */}
      {completedTasksCount > 0 && (
        <div className="clear-completed-container">
          <button
            onClick={handleClearCompleted}
            className="btn-clear"
            id="clear-completed-button"
            type="button"
          >
            Clear Completed Tasks
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
