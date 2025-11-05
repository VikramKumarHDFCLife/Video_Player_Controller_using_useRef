import React, { useRef } from 'react';
import './VideoPlayer.css';

const VideoPlayer = () => {
  const videoRef = useRef(null);

  // List of videos for the bonus feature
  const videoList = [
    {
      name: 'Big Buck Bunny (Online)',
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
    },
    {
      name: 'Elephant Dream (Online)',
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4'
    },
    {
      name: 'For Bigger Blazes (Online)',
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
    },
    {
      name: 'Sintel (Online)',
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4'
    }
  ];

  // Play video function
  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  // Pause video function
  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  // Rewind video by 5 seconds
  const handleRewind = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 5);
    }
  };

  // Forward video by 5 seconds
  const handleForward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(
        videoRef.current.duration,
        videoRef.current.currentTime + 5
      );
    }
  };

  // Toggle fullscreen
  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      } else if (videoRef.current.webkitRequestFullscreen) {
        videoRef.current.webkitRequestFullscreen();
      } else if (videoRef.current.msRequestFullscreen) {
        videoRef.current.msRequestFullscreen();
      }
    }
  };

  // Handle video selection from dropdown
  const handleVideoSelect = (event) => {
    if (videoRef.current) {
      const wasPlaying = !videoRef.current.paused;
      videoRef.current.src = event.target.value;
      videoRef.current.load();
      
      // If the previous video was playing, start playing the new one
      if (wasPlaying) {
        videoRef.current.addEventListener('loadeddata', () => {
          videoRef.current.play();
        }, { once: true });
      }
    }
  };

  return (
    <div className="video-player-container">
      <div className="video-selector">
        <label htmlFor="video-select">Choose a video: </label>
        <select 
          id="video-select" 
          onChange={handleVideoSelect}
          className="video-dropdown"
        >
          {videoList.map((video, index) => (
            <option key={index} value={video.src}>
              {video.name}
            </option>
          ))}
        </select>
      </div>

      <div className="video-wrapper">
        <video
          ref={videoRef}
          className="video-element"
          src={videoList[0].src} // Default to first video
          controls={false} // We're implementing our own controls
          preload="metadata"
        >
          Your browser does not support the video element.
        </video>
      </div>

      <div className="control-buttons">
        <button onClick={handlePlay} className="control-btn play-btn">
          ▶️ Play
        </button>
        <button onClick={handlePause} className="control-btn pause-btn">
          ⏸️ Pause
        </button>
        <button onClick={handleRewind} className="control-btn rewind-btn">
          ⏪ Rewind (-5s)
        </button>
        <button onClick={handleForward} className="control-btn forward-btn">
          ⏩ Forward (+5s)
        </button>
        <button onClick={handleFullscreen} className="control-btn fullscreen-btn">
          🔲 Fullscreen
        </button>
      </div>

      <div className="instructions">
        <h3>Instructions:</h3>
        <ul>
          <li>Use the dropdown to select different videos</li>
          <li>Click Play to start the video</li>
          <li>Click Pause to pause the video</li>
          <li>Click Rewind to go back 5 seconds</li>
          <li>Click Forward to skip ahead 5 seconds</li>
          <li>Click Fullscreen to enter fullscreen mode</li>
        </ul>
        <p><strong>Note:</strong> All controls are implemented using useRef to directly manipulate the video DOM element without useState.</p>
      </div>
    </div>
  );
};

export default VideoPlayer;
