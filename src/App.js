import React from 'react';
import VideoPlayer from './components/VideoPlayer';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Video Player Controller using useRef</h1>
        <VideoPlayer />
      </header>
    </div>
  );
}

export default App;
