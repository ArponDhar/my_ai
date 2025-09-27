import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import EnhancedChatInterface from './components/EnhancedChatInterface';
import './App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EnhancedChatInterface />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;