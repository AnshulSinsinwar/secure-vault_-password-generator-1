import React, { useState, useEffect } from 'react';
import AuthScreen from '../components/AuthScreen';
import VaultScreen from '../components/VaultScreen';

const HomePage = () => {
  const [user, setUser] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Effect to set initial dark mode state from localStorage or system preference
  useEffect(() => {
    const darkModePreference = localStorage.getItem('darkMode') === 'true' || 
           (!('darkMode' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setIsDarkMode(darkModePreference);
  }, []);


  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [isDarkMode]);

  const handleLogin = (email, password) => {
    setUser({ email, masterPassword: password });
  };

  const handleLogout = () => {
    setUser(null);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {!user ? (
        <AuthScreen onLogin={handleLogin} />
      ) : (
        <VaultScreen
          email={user.email}
          masterPassword={user.masterPassword}
          onLogout={handleLogout}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />
      )}
    </div>
  );
};

export default HomePage;