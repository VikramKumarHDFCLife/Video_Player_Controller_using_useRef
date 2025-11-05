# Video Assets

This directory would contain local video files for the bonus feature. 

For this demonstration, we're using online video sources from Google's public storage:

1. **Big Buck Bunny** - https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
2. **Elephant Dream** - https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4
3. **For Bigger Blazes** - https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4
4. **Sintel** - https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4

## To add local videos:

1. Place your `.mp4` files in this directory
2. Update the `videoList` array in `src/components/VideoPlayer.js` to include local paths like:
   ```javascript
   {
     name: 'Local Video 1',
     src: '/assets/video1.mp4'
   }
   ```

## Supported formats:
- MP4 (H.264)
- WebM
- Ogg Theora
