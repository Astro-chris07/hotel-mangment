import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import WaiterDashboard from './pages/WaiterDashboard';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!user) return <Navigate to="/login" />;

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Router>
      {user && (
        <nav className="bg-primary text-light p-4 flex justify-between items-center shadow-md">
          <div className="text-xl font-bold tracking-wider">RMS {user.role === 'Admin' ? 'Admin' : 'Waiter'}</div>
          <div className="flex items-center gap-4">
            <span className="text-sm opacity-80">Welcome, {user.name}</span>
            <button 
              onClick={logout}
              className="bg-danger hover:bg-red-600 text-white px-4 py-2 rounded text-sm transition"
            >
              Logout
            </button>
          </div>
        </nav>
      )}
      
      <main className={user ? 'p-6' : ''}>
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to={user.role === 'Admin' ? '/admin' : '/waiter'} />} />
          <Route path="/admin/*" element={
            <ProtectedRoute roles={['Admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/waiter/*" element={
            <ProtectedRoute roles={['Waiter']}>
              <WaiterDashboard />
            </ProtectedRoute>
          } />
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="*" element={<div className="text-center mt-20 text-2xl text-gray-400">404 - Not Found</div>} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
