// Build a task list application that  renders a list of tasks and allows users to add new tasks to the list. Each task should have an ID, title, boolean keyword "completed" / not completed and a description. using map and filter methods to render the list of tasks and to filter the tasks based on their completion status.

import React, { useState } from 'react';

const Task = () => {
  const [filter, setFilter] = useState ('all');

    const tasks = [
    { id: 1, title: 'HTML', completed: true, description: 'This is task 1' },
    { id: 2, title: 'CSS', completed: false, description: 'This is task 2' },
    { id: 3, title: 'JavaScript', completed: true, description: 'This is task 3' },
    { id: 4, title: 'React', completed: false, description: 'This is task 4' },
  ];

  let filteredTasks = tasks;

  if (filter === 'completed') {
    filteredTasks = tasks.filter(task => task.completed);
  }

  return (
    <div>
      <h2>Task List</h2>
      <div>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
        <button onClick={() => setFilter('notCompleted')}>Not Completed</button>
        <button onClick={() => setFilter('pending')}>Reset</button>
      </div>
      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Completed: {task.completed ? 'Yes' : 'No'}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Task;