import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import TaskCard from './TaskCard';

const Column = ({ title }) => {
  const { tasks } = useContext(TaskContext);
  
  // Derived state from global context
  const columnTasks = tasks.filter(task => task.column === title);

  return (
    <div className="column">
      <div className="column-header">
        <div className="column-title">
          {title}
        </div>
        <div className="col-count">
          {columnTasks.length}
        </div>
      </div>
      
      <div className="column-body">
        {columnTasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default Column;
