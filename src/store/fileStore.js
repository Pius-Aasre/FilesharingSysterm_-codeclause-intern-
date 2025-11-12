import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useFileStore = create(
  persist(
    (set, get) => ({
      // State
      files: [], // Array of uploaded files with metadata
      sharedLinks: [], // Array of shared link objects
      
      // Actions
      addFile: (file) => {
        const fileId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
        const fileData = {
          id: fileId,
          name: file.name,
          size: file.size,
          type: file.type,
          uploadDate: new Date().toISOString(),
          data: null, // Will store base64 data
        };
        
        // Convert file to base64 for storage
        const reader = new FileReader();
        reader.onload = () => {
          set((state) => ({
            files: [...state.files, { ...fileData, data: reader.result }]
          }));
        };
        reader.readAsDataURL(file);
        
        return fileId;
      },
      
      createSharedLink: (fileId, settings = {}) => {
        const linkId = Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
        const sharedLink = {
          id: linkId,
          fileId,
          password: settings.password || null,
          expiryDate: settings.expiryDate || null,
          createdAt: new Date().toISOString(),
          accessCount: 0,
        };
        
        set((state) => ({
          sharedLinks: [...state.sharedLinks, sharedLink]
        }));
        
        return linkId;
      },
      
      getSharedLink: (linkId) => {
        const { sharedLinks } = get();
        return sharedLinks.find(link => link.id === linkId);
      },
      
      getFileBySharedLink: (linkId, password = null) => {
        const { sharedLinks, files } = get();
        const sharedLink = sharedLinks.find(link => link.id === linkId);
        
        if (!sharedLink) {
          return { error: 'Link not found' };
        }
        
        // Check if link has expired
        if (sharedLink.expiryDate && new Date() > new Date(sharedLink.expiryDate)) {
          return { error: 'Link has expired' };
        }
        
        // Check password if required
        if (sharedLink.password && sharedLink.password !== password) {
          return { error: 'Invalid password' };
        }
        
        // Increment access count
        set((state) => ({
          sharedLinks: state.sharedLinks.map(link =>
            link.id === linkId
              ? { ...link, accessCount: link.accessCount + 1 }
              : link
          )
        }));
        
        const file = files.find(f => f.id === sharedLink.fileId);
        return { file, sharedLink };
      },
      
      removeFile: (fileId) => {
        set((state) => ({
          files: state.files.filter(file => file.id !== fileId),
          sharedLinks: state.sharedLinks.filter(link => link.fileId !== fileId)
        }));
      },
      
      removeSharedLink: (linkId) => {
        set((state) => ({
          sharedLinks: state.sharedLinks.filter(link => link.id !== linkId)
        }));
      },
      
      // Clean up expired links
      cleanupExpiredLinks: () => {
        const now = new Date();
        set((state) => ({
          sharedLinks: state.sharedLinks.filter(link => 
            !link.expiryDate || new Date(link.expiryDate) > now
          )
        }));
      },
    }),
    {
      name: 'file-sharing-storage', // Storage key
      partialize: (state) => ({
        files: state.files,
        sharedLinks: state.sharedLinks,
      }),
    }
  )
);

export default useFileStore;
