import React, { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Download, Lock, AlertCircle, File, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import useFileStore from '../store/fileStore';

const FileAccessPage = () => {
  const { linkId } = useParams();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fileData, setFileData] = useState(null);
  const [sharedLinkData, setSharedLinkData] = useState(null);
  
  const { getFileBySharedLink, getSharedLink } = useFileStore();
  
  useEffect(() => {
    const checkLinkAndAccess = async () => {
      const linkInfo = getSharedLink(linkId);
      if (!linkInfo) {
        setError('Link not found or invalid');
        return;
      }
      
      if (!linkInfo.password) {
        setLoading(true);
        const result = getFileBySharedLink(linkId, '');
        
        if (result.error) {
          setError(result.error);
        } else {
          setFileData(result.file);
          setSharedLinkData(result.sharedLink);
        }
        setLoading(false);
      } else {
        setSharedLinkData(linkInfo);
      }
    };
    
    checkLinkAndAccess();
  }, [linkId, getSharedLink, getFileBySharedLink]);
  
  const handleAccess = async (passwordAttempt = '') => {
    setLoading(true);
    setError('');
    
    try {
      const result = getFileBySharedLink(linkId, passwordAttempt);
      
      if (result.error) {
        setError(result.error);
      } else {
        setFileData(result.file);
        setSharedLinkData(result.sharedLink);
      }
    } catch (err) {
      setError('An error occurred while accessing the file');
    }
    
    setLoading(false);
  };
  
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('Please enter a password');
      return;
    }
    handleAccess(password);
  };
  
  const handleDownload = () => {
    if (!fileData) return;
    
    // Create download link
    const link = document.createElement('a');
    link.href = fileData.data;
    link.download = fileData.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  
  // If link not found, redirect to home
  if (error === 'Link not found or invalid') {
    return <Navigate to="/" replace />;
  }
  
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">File Access</h1>
          <p className="text-gray-600">Access your shared file</p>
        </div>
        
        {/* Password Required */}
        {!fileData && sharedLinkData?.password && (
          <div className="bg-white p-6 rounded-lg border shadow-sm">
            <div className="text-center mb-6">
              <Lock className="mx-auto h-12 w-12 text-blue-600 mb-4" />
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Password Required</h2>
              <p className="text-gray-600">This file is password protected</p>
            </div>
            
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  disabled={loading}
                />
              </div>
              
              {error && (
                <div className="flex items-center text-red-600 text-sm">
                  <AlertCircle className="h-4 w-4 mr-2" />
                  {error}
                </div>
              )}
              
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
              >
                {loading ? 'Accessing...' : 'Access File'}
              </button>
            </form>
          </div>
        )}
        
        {/* File Access Successful */}
        {fileData && (
          <div className="bg-white p-6 rounded-lg border shadow-sm">
            <div className="text-center mb-6">
              <File className="mx-auto h-12 w-12 text-green-600 mb-4" />
              <h2 className="text-xl font-semibold text-gray-800 mb-2">File Ready</h2>
              <p className="text-gray-600">Your file is ready for download</p>
            </div>
            
            {/* File Details */}
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 truncate">{fileData.name}</p>
                  <p className="text-sm text-gray-500">
                    {formatFileSize(fileData.size)} • {fileData.type}
                  </p>
                  <p className="text-xs text-gray-400">
                    Uploaded {format(new Date(fileData.uploadDate), 'MMM dd, yyyy HH:mm')}
                  </p>
                </div>
              </div>
            </div>
            
            {/* Expiry Warning */}
            {sharedLinkData?.expiryDate && (
              <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg mb-6">
                <div className="flex items-center text-yellow-800 text-sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  This link expires on {format(new Date(sharedLinkData.expiryDate), 'MMM dd, yyyy HH:mm')}
                </div>
              </div>
            )}
            
            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
            >
              <Download className="h-5 w-5 mr-2" />
              Download File
            </button>
          </div>
        )}
        
        {/* Error State */}
        {error && !sharedLinkData?.password && (
          <div className="bg-white p-6 rounded-lg border shadow-sm">
            <div className="text-center">
              <AlertCircle className="mx-auto h-12 w-12 text-red-500 mb-4" />
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Access Denied</h2>
              <p className="text-gray-600 mb-4">{error}</p>
              <a
                href="/"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
              >
                Go to Home
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileAccessPage;
