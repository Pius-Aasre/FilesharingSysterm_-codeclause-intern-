import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FileAccessPage from './pages/FileAccessPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/share/:linkId" element={<FileAccessPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
