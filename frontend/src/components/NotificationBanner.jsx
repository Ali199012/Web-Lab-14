import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const NotificationBanner = () => {
  const { notification } = useContext(TaskContext);

  return (
    <div className={`notification-banner ${notification ? 'show' : ''}`}>
      {notification && (
        <>
          {notification.type === 'error' ? (
            <AlertCircle color="#ef4444" size={24} />
          ) : (
            <CheckCircle2 color="#34d399" size={24} />
          )}
          <span>{notification.message}</span>
        </>
      )}
    </div>
  );
};

export default NotificationBanner;
