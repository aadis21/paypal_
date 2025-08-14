import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const savedUser = localStorage.getItem('paypal_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Hardcoded admin credentials
    if (email === 'admin@paypal.com' && password === 'Admin@123') {
      const adminUser = {
        id: 'admin',
        email: 'admin@paypal.com',
        name: 'Admin User',
        role: 'admin',
        balance: 50000
      };
      setUser(adminUser);
      localStorage.setItem('paypal_user', JSON.stringify(adminUser));
      return { success: true, user: adminUser };
    }

    // Check if user exists in localStorage
    const users = JSON.parse(localStorage.getItem('paypal_users') || '[]');
    const existingUser = users.find(u => u.email === email && u.password === password);
    
    if (existingUser) {
      const userWithoutPassword = { ...existingUser };
      delete userWithoutPassword.password;
      setUser(userWithoutPassword);
      localStorage.setItem('paypal_user', JSON.stringify(userWithoutPassword));
      return { success: true, user: userWithoutPassword };
    }

    return { success: false, error: 'Invalid email or password' };
  };

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('paypal_users') || '[]');
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'User already exists with this email' };
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role: 'user',
      balance: 1000, // Starting balance
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('paypal_users', JSON.stringify(users));

    const userWithoutPassword = { ...newUser };
    delete userWithoutPassword.password;
    setUser(userWithoutPassword);
    localStorage.setItem('paypal_user', JSON.stringify(userWithoutPassword));

    return { success: true, user: userWithoutPassword };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('paypal_user');
  };

  const updateUser = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('paypal_user', JSON.stringify(updatedUser));
    
    // Update in users array too
    const users = JSON.parse(localStorage.getItem('paypal_users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updatedData };
      localStorage.setItem('paypal_users', JSON.stringify(users));
    }
  };

  const value = {
    user,
    login,
    signup,
    logout,
    updateUser,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};