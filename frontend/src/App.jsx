import { useState, useEffect } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import TaskForm from './components/TaskForm';
import { taskAPI } from './services/api';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setCurrentPage('dashboard');
      fetchUsers();
    } else {
      setCurrentPage('login');
    }
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await taskAPI.getAllUsers();
      setUsers(response.data.users);
    } catch (err) {
      console.error('Failed to fetch users:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setCurrentPage('login');
  };

  const handleTaskCreated = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  return (
    <div className="app">
      {currentPage === 'login' && (
        <Login onSwitchToRegister={() => setCurrentPage('register')} />
      )}
      {currentPage === 'register' && (
        <Register onSwitchToLogin={() => setCurrentPage('login')} />
      )}
      {currentPage === 'dashboard' && (
        <>
          <TaskForm onTaskCreated={handleTaskCreated} users={users} />
          <Dashboard onLogout={handleLogout} />
        </>
      )}
    </div>
  );
}

export default App;
