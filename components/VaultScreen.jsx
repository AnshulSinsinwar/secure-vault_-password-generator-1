import React, { useState, useCallback } from 'react';
import { useVault } from '../hooks/useVault';
import Header from './Header';
import PasswordGenerator from './PasswordGenerator';
import VaultList from './VaultList';
import VaultItemModal from './VaultItemModal';
import Toast from './Toast';

const VaultScreen = ({ email, masterPassword, onLogout, isDarkMode, toggleDarkMode }) => {
  const { items, isLoading, isSyncing, addItem, updateItem, deleteItem } = useVault(email, masterPassword);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };
  
  const handleCopy = useCallback((text) => {
    navigator.clipboard.writeText(text).then(() => {
      showToast("Copied to clipboard!");
      setTimeout(() => {
        navigator.clipboard.writeText('');
      }, 20000); // Clear after 20 seconds
    });
  }, []);

  const handleAddNew = () => {
    setSelectedItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };
  
  const handleDelete = (id) => {
     if(window.confirm("Are you sure you want to delete this item?")){
        deleteItem(id);
        showToast("Item deleted.");
     }
  };

  const handleSave = (item) => {
    if (item.id) {
      updateItem(item);
      showToast("Item updated successfully.");
    } else {
      addItem(item);
      showToast("Item added successfully.");
    }
    setIsModalOpen(false);
  };
  
  const handlePasswordGenerated = (password) => {
    setSelectedItem({
      id: '', title: '', username: '', password, url: '', notes: ''
    });
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Header onLogout={onLogout} isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <PasswordGenerator
              onPasswordGenerated={handlePasswordGenerated}
              onCopy={handleCopy}
              showToast={showToast}
            />
          </div>
          <div className="lg:col-span-2">
            <VaultList
              items={items}
              isSyncing={isSyncing}
              onAddNew={handleAddNew}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onCopy={handleCopy}
            />
          </div>
        </div>
      </main>
      {isModalOpen && (
        <VaultItemModal
          item={selectedItem}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
        />
      )}
      {toastMessage && <Toast message={toastMessage} />}
    </div>
  );
};

export default VaultScreen;