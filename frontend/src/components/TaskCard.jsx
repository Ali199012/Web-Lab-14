import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { Trash2 } from 'lucide-react';

const TaskCard = ({ task }) => {
  const { moveTask, deleteTask } = useContext(TaskContext);

  const columns = ['To Do', 'In Progress', 'Complete'];
  const availableColumns = columns.filter(c => c !== task.column);

  const handleMove = (e) => {
    moveTask(task.id, task.title, e.target.value);
  };

  return (
    <div className="task-card" data-status={task.column}>
      <div className="task-title">{task.title}</div>
      
      <div className="task-actions">
        <select 
          className="move-select" 
          value="" 
          onChange={handleMove}
          title="Move to another column"
        >
          <option value="" disabled>Move to...</option>
          {availableColumns.map(col => (
            <option key={col} value={col}>{col}</option>
          ))}
        </select>
        
        <button 
          className="task-btn delete" 
          onClick={() => deleteTask(task.id)}
          title="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
