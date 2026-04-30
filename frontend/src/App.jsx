import React, { useState } from 'react';
import { TaskProvider } from './context/TaskContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import BoardPanel from './components/BoardPanel';
import NotificationBanner from './components/NotificationBanner';
import AddTaskModal from './components/AddTaskModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <TaskProvider>
      <div className="app-container">
        <Sidebar />
        
        <div className="main-content">
          <Header onAddClick={() => setIsModalOpen(true)} />
          <BoardPanel />
        </div>
        
        <NotificationBanner />
        
        {isModalOpen && (
          <AddTaskModal onClose={() => setIsModalOpen(false)} />
        )}
      </div>
    </TaskProvider>
  );
}

export default App;
