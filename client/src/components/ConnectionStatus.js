import React, { useState, useEffect } from 'react';
import socketService from '../services/socketService';

const ConnectionStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [connectionStatus, setConnectionStatus] = useState('connecting');
  const [showStatus, setShowStatus] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check socket connection status
    const checkConnection = () => {
      const status = socketService.getConnectionStatus();
      setConnectionStatus(status);
      
      if (status === 'disconnected' || !isOnline) {
        setShowStatus(true);
      } else {
        setShowStatus(false);
      }
    };

    const interval = setInterval(checkConnection, 2000);
    checkConnection();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(interval);
    };
  }, [isOnline]);

  if (!showStatus) return null;

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className={`px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2 ${
        isOnline && connectionStatus === 'connected' 
          ? 'bg-green-500 text-white' 
          : 'bg-red-500 text-white'
      }`}>
        <div className={`w-2 h-2 rounded-full ${
          isOnline && connectionStatus === 'connected' ? 'bg-white' : 'bg-white animate-pulse'
        }`}></div>
        <span className="text-sm font-medium">
          {!isOnline 
            ? 'No Internet Connection' 
            : connectionStatus === 'connected' 
              ? 'Connected' 
              : 'Reconnecting...'
          }
        </span>
      </div>
    </div>
  );
};

export default ConnectionStatus;
