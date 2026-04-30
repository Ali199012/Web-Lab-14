import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { Plus } from 'lucide-react';

const Header = ({ onAddClick }) => {
  const { tasks } = useContext(TaskContext);

  return (
    <header className="header">
      <div className="header-title">Project Board</div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <div className="task-badge">
          {tasks.length} {tasks.length === 1 ? 'Task' : 'Tasks'} Total
        </div>
        
        <button className="add-btn" onClick={onAddClick}>
          <Plus size={18} /> New Task
        </button>
      </div>
    </header>
  );
};

export default Header;
