import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { LayoutDashboard } from 'lucide-react';

const Sidebar = () => {
  const { tasks } = useContext(TaskContext);

  const todoCount = tasks.filter(t => t.column === 'To Do').length;
  const progressCount = tasks.filter(t => t.column === 'In Progress').length;
  const completeCount = tasks.filter(t => t.column === 'Complete').length;
  const total = tasks.length || 1; // avoid division by zero

  const todoPct = (todoCount / total) * 100;
  const progressPct = (progressCount / total) * 100;
  const completePct = (completeCount / total) * 100;

  return (
    <aside className="sidebar">
      <h2><LayoutDashboard className="icon" /> Kanban</h2>

      <div className="progress-summary">
        <h3>Progress Summary</h3>
        
        <div className="progress-item">
          <span>To Do</span>
          <span>{todoCount}</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${todoPct}%`, background: 'var(--todo-gradient)' }}></div>
        </div>
        
        <div className="progress-item" style={{ marginTop: '1rem' }}>
          <span>In Progress</span>
          <span>{progressCount}</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${progressPct}%`, background: 'var(--progress-gradient)' }}></div>
        </div>

        <div className="progress-item" style={{ marginTop: '1rem' }}>
          <span>Complete</span>
          <span>{completeCount}</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${completePct}%`, background: 'var(--complete-gradient)' }}></div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
