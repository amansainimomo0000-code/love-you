import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

export default function AudioPlayer({ currentTrack, isPlaying, setIsPlaying }) {
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        // Must interact with document first to play audio, handled by UI clicks
        audioRef.current.play().catch(e => console.log("Audio play blocked by browser. User interaction needed.", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      zIndex: 1000,
      padding: '0.75rem 1.5rem',
      borderRadius: '50px',
      background: 'rgba(10, 0, 4, 0.8)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 51, 102, 0.3)',
      boxShadow: '0 0 20px rgba(255, 51, 102, 0.2)'
    }}>
      <audio 
        ref={audioRef} 
        src={`/audio/${currentTrack}.mp3`} 
        loop 
      />
      
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: '0.7rem', color: '#ffb3c6', textTransform: 'uppercase', letterSpacing: '1px' }}>Now Playing</span>
        <span style={{ fontSize: '0.9rem', color: 'white', fontWeight: '500' }}>
          {currentTrack === 'timro_pratiksha' ? 'Romantic Theme' : 'I Wanna Be Yours'}
        </span>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '1rem' }}>
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          style={{ background: 'transparent', border: 'none', color: '#ff3366', cursor: 'pointer', padding: '5px' }}
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>
        <button 
          onClick={toggleMute}
          style={{ background: 'transparent', border: 'none', color: '#ff3366', cursor: 'pointer', padding: '5px' }}
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>
    </div>
  );
}
