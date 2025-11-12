# File Sharing Platform

A user-friendly file-sharing platform built with React.js, Tailwind CSS, and Zustand that allows users to upload files without login credentials and share them securely with password protection and expiry dates.

## Features

### 🚀 **No Registration Required**
- Upload files instantly without creating an account
- Simple drag-and-drop interface
- Multiple file selection support

### 🔒 **Security Features**
- Optional password protection for shared links
- Customizable expiry dates and times
- Automatic cleanup of expired links

### 📁 **File Management**
- Support for files up to 10MB
- Real-time upload progress tracking
- File type and size validation

### 🔗 **Smart Link Sharing**
- Generate unique, shareable links
- One-click copy to clipboard
- View access statistics
- Link management dashboard

## Technology Stack

- **Frontend**: React.js 19.1.1
- **Styling**: Tailwind CSS 3.4
- **State Management**: Zustand with persistence
- **Routing**: React Router DOM 7.8
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

## How It Works

### 1. Upload Files
- Drag and drop files or click to select
- Files are converted to base64 and stored locally
- Maximum file size: 10MB per file

### 2. Set Security Options
- **Password Protection**: Add optional password for secure access
- **Auto Expiry**: Set custom expiration date and time
- **No Settings**: Create public links with no restrictions

### 3. Share Links
- Copy generated shareable links
- Monitor access statistics
- Manage and delete links as needed

### 4. Access Files
- Use shared links to access files
- Enter password if required
- Download files directly from browser

## Project Structure

```
src/
├── components/
│   ├── FileUpload.js          # Drag-and-drop file upload component
│   ├── SharingSettings.js     # Password and expiry settings
│   └── SharedLinkDisplay.js   # Link display and management
├── pages/
│   ├── HomePage.js            # Main upload and dashboard page
│   └── FileAccessPage.js      # File access with password protection
├── store/
│   └── fileStore.js           # Zustand store for state management
└── App.js                     # Main app with routing
```

## Storage

Files are stored locally in the browser using localStorage with Zustand persistence. This means:
- Files persist between browser sessions
- Data is specific to each browser/device
- No server-side storage required for demo purposes

## Security Considerations

### For Production Use:
- Implement server-side file storage
- Add file scanning for malware
- Implement rate limiting
- Add HTTPS enforcement
- Consider file encryption at rest
- Add audit logging

### Current Demo Limitations:
- Files stored in browser localStorage (limited size)
- No server-side validation
- Links accessible to anyone with the URL

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
