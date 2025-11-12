import React, { useState } from 'react';
import { Lock, Calendar, Clock, Shield } from 'lucide-react';

const SharingSettings = ({ onCreateLink, file }) => {
  const [password, setPassword] = useState('');
  const [enablePassword, setEnablePassword] = useState(false);
  const [expiryDate, setExpiryDate] = useState('');
  const [expiryTime, setExpiryTime] = useState('');
  const [enableExpiry, setEnableExpiry] = useState(false);

  const handleCreateLink = () => {
    const settings = {};
    
    if (enablePassword && password.trim()) {
      settings.password = password;
    }
    
    if (enableExpiry && expiryDate) {
      const dateTime = expiryTime 
        ? `${expiryDate}T${expiryTime}` 
        : `${expiryDate}T23:59:59`;
      settings.expiryDate = new Date(dateTime).toISOString();
    }
    
    onCreateLink(settings);
    
    // Reset form
    setPassword('');
    setEnablePassword(false);
    setExpiryDate('');
    setExpiryTime('');
    setEnableExpiry(false);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];
  
  // Get current time for minimum time selection if date is today
  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

  return (
    <div className="bg-white p-6 rounded-lg border shadow-sm max-w-md mx-auto">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        <Shield className="h-5 w-5 mr-2 text-blue-600" />
        Sharing Settings
      </h3>
      
      {/* File Info */}
      <div className="bg-gray-50 p-3 rounded-lg mb-6">
        <p className="text-sm font-medium text-gray-700 truncate">{file.name}</p>
        <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
      </div>
      
      {/* Password Protection */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <label className="flex items-center text-sm font-medium text-gray-700">
            <Lock className="h-4 w-4 mr-2" />
            Password Protection
          </label>
          <button
            onClick={() => setEnablePassword(!enablePassword)}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors
              ${enablePassword ? 'bg-blue-600' : 'bg-gray-200'}
            `}
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${enablePassword ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>
        
        {enablePassword && (
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        )}
      </div>
      
      {/* Expiry Date */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <label className="flex items-center text-sm font-medium text-gray-700">
            <Calendar className="h-4 w-4 mr-2" />
            Auto Expiry
          </label>
          <button
            onClick={() => setEnableExpiry(!enableExpiry)}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors
              ${enableExpiry ? 'bg-blue-600' : 'bg-gray-200'}
            `}
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${enableExpiry ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>
        
        {enableExpiry && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Expiry Date
              </label>
              <input
                type="date"
                value={expiryDate}
                min={today}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Expiry Time (optional)
              </label>
              <input
                type="time"
                value={expiryTime}
                min={expiryDate === today ? currentTime : undefined}
                onChange={(e) => setExpiryTime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>
          </div>
        )}
      </div>
      
      {/* Create Link Button */}
      <button
        onClick={handleCreateLink}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
      >
        <Clock className="h-4 w-4 mr-2" />
        Create Shareable Link
      </button>
    </div>
  );
};

export default SharingSettings;
