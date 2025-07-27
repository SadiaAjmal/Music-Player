// src/App.js
import React, { useState, useRef, useEffect } from 'react';
import MusicPlayer from './components/MusicPlayer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-purple-300 flex items-center justify-center p-4">
      <MusicPlayer />
    </div>
  );
}

export default App;