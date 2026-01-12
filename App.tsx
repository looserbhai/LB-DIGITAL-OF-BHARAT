
import React, { useState, useEffect } from 'react';
import { UserRole } from './types';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import VendorDashboard from './components/vendor/VendorDashboard';
import AdminDashboard from './components/admin/AdminDashboard';

const App: React.FC = () => {
  const [user, setUser] = useState<{ role: UserRole; name: string } | null>(null);
  const [view, setView] = useState<'login' | 'register'>('login');

  // Persistence check (mock)
  useEffect(() => {
    const savedUser = localStorage.getItem('erp_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (role: UserRole) => {
    const newUser = { role, name: role === UserRole.ADMIN ? 'Admin User' : 'Vendor One' };
    setUser(newUser);
    localStorage.setItem('erp_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('erp_user');
  };

  if (!user) {
    return view === 'login' ? (
      <Login onLogin={handleLogin} onSwitch={() => setView('register')} />
    ) : (
      <Register onRegister={() => setView('login')} onSwitch={() => setView('login')} />
    );
  }

  return user.role === UserRole.VENDOR ? (
    <VendorDashboard onLogout={handleLogout} />
  ) : (
    <AdminDashboard onLogout={handleLogout} />
  );
};

export default App;
