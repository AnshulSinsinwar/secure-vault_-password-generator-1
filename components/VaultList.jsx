import React, { useState, useMemo } from 'react';
import VaultItem from './VaultItem';
import { IconSearch, IconPlus } from './Icon';

const Spinner = () => (
    <svg className="animate-spin h-5 w-5 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const VaultList = ({ items, onAddNew, onEdit, onDelete, onCopy, isSyncing }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = useMemo(() => {
    if (!searchTerm) return items;
    const lowercasedTerm = searchTerm.toLowerCase();
    return items.filter(item =>
      item.title.toLowerCase().includes(lowercasedTerm) ||
      item.username.toLowerCase().includes(lowercasedTerm) ||
      item.url.toLowerCase().includes(lowercasedTerm)
    );
  }, [items, searchTerm]);

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Vault</h2>
          {isSyncing && <Spinner />}
        </div>
        <div className="w-full sm:w-auto flex gap-2">
            <div className="relative flex-grow">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <IconSearch className="w-5 h-5 text-gray-400" />
              </span>
              <input
                type="text"
                placeholder="Search vault..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
             <button
              onClick={onAddNew}
              className="flex-shrink-0 flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-primary-600 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:ring-offset-gray-800 focus:ring-primary-500 transition-transform transform hover:scale-105"
            >
              <IconPlus className="w-5 h-5" />
              <span className="hidden sm:inline">Add New</span>
            </button>
        </div>
      </div>
      
      <div className="space-y-3">
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <VaultItem
              key={item.id}
              item={item}
              onEdit={onEdit}
              onDelete={onDelete}
              onCopy={onCopy}
            />
          ))
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-500 dark:text-gray-400">
              {searchTerm ? 'No items match your search.' : 'Your vault is empty.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VaultList;
