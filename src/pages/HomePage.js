import React, { useState, useEffect } from 'react';
import { Share2, FileText, Clock } from 'lucide-react';
import FileUpload from '../components/FileUpload';
import SharingSettings from '../components/SharingSettings';
import SharedLinkDisplay from '../components/SharedLinkDisplay';
import useFileStore from '../store/fileStore';

const HomePage = () => {
  const [selectedFileId, setSelectedFileId] = useState(null);
  const { files, createSharedLink, sharedLinks, cleanupExpiredLinks } = useFileStore();
  
  const selectedFile = files.find(f => f.id === selectedFileId);
  
  useEffect(() => {
    cleanupExpiredLinks();
  }, [cleanupExpiredLinks]);
  
  const handleFileUploaded = (fileId) => {
    setSelectedFileId(fileId);
  };
  
  const handleCreateLink = (settings) => {
    if (!selectedFileId) return;
    
    createSharedLink(selectedFileId, settings);
    setSelectedFileId(null);
  };
  
  const getAllSharedLinks = () => {
    // Only return shared links from the store, no need for separate createdLinks array
    return sharedLinks.map(link => ({ linkId: link.id, fileId: link.fileId }));
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center">
            <Share2 className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">File Sharing Platform</h1>
              <p className="text-gray-600">Share files securely without registration</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-blue-600" />
                Upload Files
              </h2>
              <FileUpload onFileUploaded={handleFileUploaded} />
            </div>
            
            {selectedFile && (
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-blue-600" />
                  Share Settings
                </h2>
                <SharingSettings 
                  file={selectedFile} 
                  onCreateLink={handleCreateLink}
                />
              </div>
            )}
          </div>
          
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Share2 className="h-5 w-5 mr-2 text-blue-600" />
              Shared Links
            </h2>
            
            <div className="space-y-4">
              {getAllSharedLinks().length === 0 ? (
                <div className="bg-white p-8 rounded-lg border text-center">
                  <Share2 className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-500">No shared links yet</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Upload a file and create a shareable link to get started
                  </p>
                </div>
              ) : (
                getAllSharedLinks().map(({ linkId, fileId }) => (
                  <SharedLinkDisplay 
                    key={linkId} 
                    linkId={linkId} 
                    fileId={fileId}
                  />
                ))
              )}
            </div>
          </div>
        </div>
        
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">How it works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-start">
              <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-semibold mr-3 mt-0.5">1</div>
              <div>
                <p className="font-medium text-blue-900">Upload your file</p>
                <p className="text-blue-700 mt-1">Drag and drop or click to select files up to 10MB</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-semibold mr-3 mt-0.5">2</div>
              <div>
                <p className="font-medium text-blue-900">Set security options</p>
                <p className="text-blue-700 mt-1">Add password protection and expiry dates for extra security</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-semibold mr-3 mt-0.5">3</div>
              <div>
                <p className="font-medium text-blue-900">Share the link</p>
                <p className="text-blue-700 mt-1">Copy and share the generated link with anyone</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
