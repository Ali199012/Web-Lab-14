import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import Column from './Column';

const BoardPanel = () => {
  const { loading } = useContext(TaskContext);

  return (
    <main className="board-panel">
      {loading && (
        <div className="loading-overlay">
          <div className="spinner"></div>
          <div>Loading workspace...</div>
        </div>
      )}
      
      <Column title="To Do" />
      <Column title="In Progress" />
      <Column title="Complete" />
    </main>
  );
};

export default BoardPanel;
