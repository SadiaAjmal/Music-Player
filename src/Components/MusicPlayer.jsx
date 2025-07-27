
import React, { useState, useRef, useEffect } from 'react';
import aud1 from "../../public/audio/aud1.mp3";

const MusicPlayer = () => {
  // Nasheeds without music

const songs = [
  {
    id: 1,
    title: 'Tala’al Badru Alayna',
    artist: 'Maher Zain',
    album: 'Vocals Only',
    duration: 277,
    cover: 'https://images.unsplash.com/photo-1519730722595-a5ff788dea4d?auto=format&fit=crop&w=600&q=80',
    audio: '/audio/aud1.mp3'
  },
  {
    id: 2,
    title: 'Allahu Allah',
    artist: 'Owais Raza Qadri',
    album: 'A Cappella Series',
    duration: 423,
    cover: 'https://images.unsplash.com/photo-1500336624523-d727130c19b9?auto=format&fit=crop&w=600&q=80',
    audio: '/audio/aud2.mp3'
  },
  {
    id: 3,
    title: 'Hasbi Rabbi',
    artist: 'Sami Yusuf',
    album: 'Pure Vocals',
    duration: 319,
    cover: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=600&q=80',
    audio: '/audio/aud3.mp3'
  },

];



  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [duration, setDuration] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  
  const audioRef = useRef(null);
  
  // Handle play/pause
  const togglePlayPause = () => {
    if (!userInteracted) setUserInteracted(true);
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Playback failed:", error);
        });
      }
    }
    setIsPlaying(!isPlaying);
  };
  
  // Handle next song
  const nextSong = () => {
    setCurrentSongIndex((prevIndex) => (prevIndex + 1) % songs.length);
  };
  
  // Handle previous song
  const prevSong = () => {
    setCurrentSongIndex((prevIndex) => (prevIndex - 1 + songs.length) % songs.length);
  };
  
  // Handle time update
  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };
  
  // Handle seek
  const handleSeek = (e) => {
    const newTime = e.target.value;
    setCurrentTime(newTime);
    audioRef.current.currentTime = newTime;
  };
  
  // Handle volume change
  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
  };
  
  // Format time (seconds to mm:ss)
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };
  
  // When song changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      
      // Only autoplay if user has interacted before
      if (userInteracted) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.log("Autoplay prevented:", error);
            setIsPlaying(false);
          });
        }
      }
    }
  }, [currentSongIndex, userInteracted]);
  
  // Set duration when metadata loads
  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
    audioRef.current.volume = volume;
  };

  // Handle initial user interaction
  const handleInitialInteraction = () => {
    if (!userInteracted) {
      setUserInteracted(true);
      if (!isPlaying) {
        togglePlayPause();
      }
    }
  };

  return (
    <div 
      className="w-full max-w-md bg-gray-800 rounded-2xl shadow-2xl overflow-hidden"
      onClick={handleInitialInteraction}
    >
      {/* Audio element */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextSong}
        onLoadedMetadata={handleLoadedMetadata}
      >
        <source src={songs[currentSongIndex].audio} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      
      {/* Album Art */}
      <div className="relative">
        <img 
          src={songs[currentSongIndex].cover} 
          alt={`${songs[currentSongIndex].title} album cover`} 
          className="w-full h-72 object-cover"
          crossOrigin="anonymous"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'%3E%3Crect width='600' height='600' fill='%234B5563'/%3E%3Cpath d='M300,150 L375,300 L300,375 L225,300 Z' fill='%237C3AED'/%3E%3Ctext x='300' y='500' font-family='Arial' font-size='40' fill='white' text-anchor='middle'%3ENasheed%3C/text%3E%3C/svg%3E";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        
        {/* Playback status for mobile */}
        {!userInteracted && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-70">
            <div className="text-center p-4">
              <div className="animate-pulse mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </div>
              <p className="text-white text-lg font-medium">Tap anywhere to start listening</p>
              <p className="text-gray-300 mt-2">Experience authentic Arabic & Urdu nasheeds</p>
            </div>
          </div>
        )}
      </div>
      
      {/* Song Info */}
      <div className="p-6">
        <h2 className="text-2xl font-bold text-white truncate">{songs[currentSongIndex].title}</h2>
        <p className="text-gray-400">{songs[currentSongIndex].artist}</p>
        <p className="text-gray-500 text-sm">{songs[currentSongIndex].album}</p>
        
        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex justify-between text-sm text-gray-400 mb-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />
        </div>
        
        {/* Controls */}
        <div className="flex items-center justify-center mt-8 space-x-8">
          <button 
            onClick={prevSong}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Previous song"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            onClick={togglePlayPause}
            className="bg-purple-600 hover:bg-purple-700 text-white rounded-full p-4 transition-colors"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </button>
          
          <button 
            onClick={nextSong}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Next song"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        
        {/* Volume Control */}
        <div className="flex items-center mt-8 space-x-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M12 6a9 9 0 010 12m-4.5-9.5L12 3v18l-4.5-4.5H4a1 1 0 01-1-1v-7a1 1 0 011-1h3.5z" />
          </svg>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
        </div>
      </div>
      
      {/* Playlist */}
      <div className="bg-gray-900 p-4 max-h-60 overflow-y-auto">
        <h3 className="text-gray-400 text-sm font-semibold uppercase mb-2">Nasheed Collection</h3>
        <ul>
          {songs.map((song, index) => (
            <li 
              key={song.id} 
              className={`flex items-center p-3 rounded-lg cursor-pointer ${currentSongIndex === index ? 'bg-purple-900' : 'hover:bg-gray-800'}`}
              onClick={() => {
                setCurrentSongIndex(index);
                if (!userInteracted) setUserInteracted(true);
                setIsPlaying(true);
              }}
            >
              <div className="bg-gray-700 rounded mr-3 w-10 h-10 flex items-center justify-center">
                {currentSongIndex === index && isPlaying ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`font-medium truncate ${currentSongIndex === index ? 'text-purple-400' : 'text-white'}`}>
                  {song.title}
                </p>
                <p className="text-gray-500 text-sm truncate">{song.artist}</p>
              </div>
              <span className="text-gray-500 text-sm">{formatTime(song.duration)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MusicPlayer;