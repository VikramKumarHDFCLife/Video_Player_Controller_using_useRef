# Video Player Controller using useRef

This is a React application that demonstrates how to create a video player with custom controls using the `useRef` hook to directly manipulate the DOM.

## Features

### Core Features
- **Video Playback**: Play and pause video controls
- **Seeking**: Rewind (-5s) and Forward (+5s) functionality
- **Fullscreen**: Enter fullscreen mode
- **useRef Implementation**: All video controls are implemented using `useRef` without `useState`

### Bonus Features
- **Multiple Video Selection**: Dropdown to switch between different videos
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, dark theme with gradient buttons

## Technologies Used
- React 18
- JavaScript (ES6+)
- CSS3 with Flexbox and Grid
- HTML5 Video API

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Video_Player_Controller_using_useRef
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── VideoPlayer.js      # Main video player component
│   └── VideoPlayer.css     # Styles for video player
├── App.js                  # Main App component
├── App.css                 # App styles
├── index.js               # Entry point
└── index.css              # Global styles
```

## Implementation Details

### useRef Usage
The project uses `useRef` to directly access and manipulate the HTML5 video element:

```javascript
const videoRef = useRef(null);

// Example: Play video
const handlePlay = () => {
  if (videoRef.current) {
    videoRef.current.play();
  }
};
```

### Key Functions
- `handlePlay()`: Starts video playback
- `handlePause()`: Pauses video playback
- `handleRewind()`: Moves video backward by 5 seconds
- `handleForward()`: Moves video forward by 5 seconds
- `handleFullscreen()`: Enters fullscreen mode
- `handleVideoSelect()`: Switches between different videos

### Video Sources
The application includes multiple video sources:
- Big Buck Bunny (Primary)
- Elephant Dream
- For Bigger Blazes
- Sintel

All videos are served from Google's public video storage for demonstration purposes.

## Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Assignment Requirements Fulfilled

✅ **Core Requirements:**
- ✅ Renders `<video>` element with sample video
- ✅ Implements Play, Pause, Rewind, Forward, and Fullscreen buttons
- ✅ Uses `useRef` for video manipulation
- ✅ No `useState` used for video control

✅ **Bonus Requirements:**
- ✅ Multiple video selection dropdown
- ✅ Video switching functionality
- ✅ All controls work with switched videos
- ✅ Responsive design

## Future Enhancements
- Volume control slider
- Progress bar with seeking
- Playback speed controls
- Video quality selection
- Playlist functionality

## License
This project is created for educational purposes.
