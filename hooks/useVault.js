import { useState, useEffect, useCallback } from 'react';
import { encrypt, decrypt } from '../services/cryptoService';

export const useVault = (email, masterPassword) => {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const loadVault = async () => {
      if (!masterPassword || !email) {
        setIsLoading(false);
        return;
      }
      setIsLoading(true);
      try {
        const res = await fetch(`/api/vault?email=${encodeURIComponent(email)}`);
        const { encryptedData } = await res.json();
        
        if (encryptedData) {
          const decryptedJson = await decrypt(encryptedData, masterPassword);
          const decryptedItems = JSON.parse(decryptedJson);
          setItems(decryptedItems);
        } else {
          // New vault, no items yet.
          setItems([]);
        }
      } catch (error) {
        console.error("Failed to load or decrypt vault data:", error);
        // This can happen if the master password is wrong.
        // The AuthScreen should handle this before we get here, but as a fallback:
        setItems([]); 
      } finally {
        setIsLoading(false);
      }
    };
    loadVault();
  }, [masterPassword, email]);
  
  const saveItems = useCallback(async (updatedItems) => {
    if (!masterPassword || !email) return;
    setIsSyncing(true);
    try {
      const jsonToEncrypt = JSON.stringify(updatedItems);
      const encryptedData = await encrypt(jsonToEncrypt, masterPassword);
      
      await fetch('/api/vault', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, encryptedData }),
      });
      setItems(updatedItems);
    } catch (error) {
      console.error("Failed to save vault data:", error);
      // Here you might want to show a toast to the user
    } finally {
        setIsSyncing(false);
    }
  }, [masterPassword, email]);

  const addItem = (item) => {
    const newItem = { ...item, id: new Date().toISOString() };
    saveItems([...items, newItem]);
  };

  const updateItem = (updatedItem) => {
    const updatedItems = items.map(item =>
      item.id === updatedItem.id ? updatedItem : item
    );
    saveItems(updatedItems);
  };

  const deleteItem = (id) => {
    const updatedItems = items.filter(item => item.id !== id);
    saveItems(updatedItems);
  };

  return { items, isLoading, isSyncing, addItem, updateItem, deleteItem };
};