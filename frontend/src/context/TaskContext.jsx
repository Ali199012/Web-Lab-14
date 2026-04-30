import React, { createContext, useReducer, useEffect, useCallback } from 'react';

// Single source of truth Context
export const TaskContext = createContext();

const initialState = {
  tasks: [],
  loading: false,
  error: null,
  notification: null // { message: string, type: string }
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_INIT':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, tasks: action.payload };
    case 'FETCH_FAILURE':
      return { ...state, loading: false, error: action.payload };
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? action.payload : task
        )
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };
    case 'SHOW_NOTIFICATION':
      return { ...state, notification: action.payload };
    case 'HIDE_NOTIFICATION':
      return { ...state, notification: null };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const API_URL = 'http://localhost:5000/api/tasks';

  // Async API Call wrapper to handle global fetching
  useEffect(() => {
    const fetchTasks = async () => {
      dispatch({ type: 'FETCH_INIT' });
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to fetch tasks');
        const data = await response.json();
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
      } catch (err) {
        dispatch({ type: 'FETCH_FAILURE', payload: err.message });
        showNotification('Failed to load tasks', 'error');
      }
    };
    fetchTasks();
  }, []);

  const showNotification = useCallback((message, type = 'success') => {
    dispatch({ type: 'SHOW_NOTIFICATION', payload: { message, type } });
    setTimeout(() => {
      dispatch({ type: 'HIDE_NOTIFICATION' });
    }, 3000);
  }, []);

  const addTask = async (title, column) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, column })
      });
      const data = await response.json();
      dispatch({ type: 'ADD_TASK', payload: data });
      showNotification('Task added successfully');
      return true;
    } catch (err) {
      showNotification('Failed to add task', 'error');
      return false;
    }
  };

  const moveTask = async (id, title, newColumn) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, column: newColumn })
      });
      const data = await response.json();
      dispatch({ type: 'UPDATE_TASK', payload: data });
      showNotification(`Task moved to ${newColumn}`);
    } catch (err) {
      showNotification('Failed to move task', 'error');
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      dispatch({ type: 'DELETE_TASK', payload: id });
      showNotification('Task deleted successfully');
    } catch (err) {
      showNotification('Failed to delete task', 'error');
    }
  };

  return (
    <TaskContext.Provider
      value={{
        ...state,
        addTask,
        moveTask,
        deleteTask,
        showNotification
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
