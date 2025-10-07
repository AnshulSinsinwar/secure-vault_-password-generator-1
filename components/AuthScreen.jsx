import React, { useState } from 'react';
import { IconLock, IconEye, IconEyeOff } from './Icon';
import { decrypt } from '../services/cryptoService';

const AuthScreen = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || password.length < 8) {
      setError('Email is required and password must be at least 8 characters long.');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch(`/api/vault?email=${encodeURIComponent(email)}`);
      if (!res.ok) {
        throw new Error('Could not connect to the server.');
      }
      const { encryptedData } = await res.json();
      
      if (!encryptedData) {
        throw new Error('Invalid credentials');
      }
      
      await decrypt(encryptedData, password);
      
      onLogin(email, password);
    } catch (err) {
      console.error(err);
      setError('Invalid email or master password.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    if (!email || password.length < 8) {
      setError('Email is required and password must be at least 8 characters long.');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch(`/api/vault?email=${encodeURIComponent(email)}`);
      if (!res.ok) throw new Error('Could not connect to the server.');
      const { encryptedData } = await res.json();
      
      if (encryptedData) {
        setError('An account with this email already exists.');
      } else {
        onLogin(email, password);
      }
    } catch (err) {
      console.error(err);
      setError('Could not create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-6 bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
        <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-primary-100 dark:bg-primary-900/50">
                <IconLock className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
            Secure Vault
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Enter your master password to unlock.
          </p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-500">
            This is a demo. Your password is not stored anywhere unless you enable cloud storage.
          </p>
        </div>
        <form className="mt-8 space-y-6">
          <div className="space-y-4">
            <div>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="relative block w-full px-4 py-3 text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="your.email@gmail.com"
                disabled={isLoading}
              />
            </div>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="relative block w-full px-4 py-3 text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Master Password"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 dark:text-gray-400"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <IconEyeOff className="w-5 h-5" /> : <IconEye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && <p className="text-sm text-center text-red-500">{error}</p>}
          
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              type="submit"
              onClick={handleLogin}
              disabled={isLoading}
              className="group relative flex justify-center w-full px-4 py-3 text-sm font-semibold text-white bg-primary-600 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:ring-offset-gray-800 focus:ring-primary-500 transition-transform transform hover:scale-105 disabled:bg-primary-400 disabled:scale-100 disabled:cursor-not-allowed"
            >
              {isLoading ? '...' : 'Unlock Vault'}
            </button>
            <button
              type="button"
              onClick={handleCreateAccount}
              disabled={isLoading}
              className="group relative flex justify-center w-full px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-200 bg-gray-200 dark:bg-gray-600 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:ring-offset-gray-800 focus:ring-primary-500 transition-transform transform hover:scale-105 disabled:bg-gray-300 disabled:dark:bg-gray-700 disabled:scale-100 disabled:cursor-not-allowed"
            >
              {isLoading ? '...' : 'Create account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthScreen;