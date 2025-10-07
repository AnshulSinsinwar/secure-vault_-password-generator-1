import React from 'react';
import { IconCopy, IconEdit, IconTrash, IconGlobe } from './Icon';

const VaultItem = ({ item, onEdit, onDelete, onCopy }) => {
  const getFaviconUrl = (url) => {
    try {
      if (!url || !url.startsWith('http')) {
          // Provide a fallback for invalid or missing URLs
          throw new Error('Invalid URL');
      }
      const { hostname } = new URL(url);
      return `https://www.google.com/s2/favicons?domain=${hostname}&sz=32`;
    } catch (e) {
      return `https://ui-avatars.com/api/?name=${item.title.charAt(0)}&size=32&background=random&color=fff`; // Fallback icon
    }
  };

  return (
    <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg flex items-center justify-between transition-shadow hover:shadow-md">
      <div className="flex items-center gap-4 truncate">
        <img
          src={getFaviconUrl(item.url)}
          alt="favicon"
          className="w-8 h-8 rounded-full flex-shrink-0 bg-gray-200"
          onError={(e) => { e.currentTarget.src = `https://ui-avatars.com/api/?name=${item.title.charAt(0)}&size=32&background=random&color=fff`; }}
        />
        <div className="truncate">
          <h3 className="font-semibold text-gray-800 dark:text-gray-100 truncate">{item.title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{item.username}</p>
        </div>
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0 ml-4">
        {item.url && (
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition" aria-label="Visit URL">
                 <IconGlobe className="w-5 h-5" />
            </a>
        )}
        <button onClick={() => onCopy(item.password || '')} className="p-2 text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition" aria-label="Copy password">
          <IconCopy className="w-5 h-5" />
        </button>
        <button onClick={() => onEdit(item)} className="p-2 text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition" aria-label="Edit item">
          <IconEdit className="w-5 h-5" />
        </button>
        <button onClick={() => onDelete(item.id)} className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition" aria-label="Delete item">
          <IconTrash className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default VaultItem;
