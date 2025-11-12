import React, { useState } from 'react';
import { Copy, Check, Link2, Eye, Calendar, Lock, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import useFileStore from '../store/fileStore';

const SharedLinkDisplay = ({ linkId, fileId }) => {
  const [copied, setCopied] = useState(false);
  const { getSharedLink, removeSharedLink, files } = useFileStore();
  
  const sharedLink = getSharedLink(linkId);
  const file = files.find(f => f.id === fileId);
  
  if (!sharedLink || !file) return null;
  
  const shareUrl = `${window.location.origin}/share/${linkId}`;
  
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for browsers that don't support clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = shareUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this shared link?')) {
      removeSharedLink(linkId);
    }
  };
  
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  
  const isExpired = sharedLink.expiryDate && new Date() > new Date(sharedLink.expiryDate);
  
  return (
    <div className={`bg-white p-6 rounded-lg border shadow-sm ${isExpired ? 'opacity-60' : ''}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <Link2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
          <div>
            <h3 className="font-medium text-gray-800 truncate max-w-xs">
              {file.name}
            </h3>
            <p className="text-sm text-gray-500">
              {formatFileSize(file.size)} • Created {format(new Date(sharedLink.createdAt), 'MMM dd, yyyy')}
            </p>
          </div>
        </div>
        <button
          onClick={handleDelete}
          className="text-gray-400 hover:text-red-500 transition-colors duration-200"
          title="Delete shared link"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      
      {/* Status Indicators */}
      <div className="flex flex-wrap gap-2 mb-4">
        {sharedLink.password && (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <Lock className="h-3 w-3 mr-1" />
            Password Protected
          </span>
        )}
        
        {sharedLink.expiryDate && (
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
            isExpired 
              ? 'bg-red-100 text-red-800' 
              : 'bg-green-100 text-green-800'
          }`}>
            <Calendar className="h-3 w-3 mr-1" />
            {isExpired ? 'Expired' : `Expires ${format(new Date(sharedLink.expiryDate), 'MMM dd, yyyy HH:mm')}`}
          </span>
        )}
        
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          <Eye className="h-3 w-3 mr-1" />
          {sharedLink.accessCount} views
        </span>
      </div>
      
      {/* Share URL */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Shareable Link
        </label>
        
        <div className="flex">
          <input
            type="text"
            value={shareUrl}
            readOnly
            className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg bg-gray-50 text-sm focus:outline-none"
          />
          <button
            onClick={copyToClipboard}
            className={`
              px-4 py-2 border border-l-0 border-gray-300 rounded-r-lg transition-all duration-200
              ${copied 
                ? 'bg-green-500 text-white' 
                : 'bg-white hover:bg-gray-50 text-gray-700'
              }
            `}
          >
            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </div>
        
        {copied && (
          <p className="text-sm text-green-600 flex items-center">
            <Check className="h-4 w-4 mr-1" />
            Link copied to clipboard!
          </p>
        )}
        
        {isExpired && (
          <p className="text-sm text-red-600 flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            This link has expired and is no longer accessible.
          </p>
        )}
      </div>
    </div>
  );
};

export default SharedLinkDisplay;
