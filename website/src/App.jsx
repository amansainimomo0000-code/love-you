import React, { useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import Hero from './components/Hero';
import AudioPlayer from './components/AudioPlayer';
import LoveLetter from './components/LoveLetter';
import PhotoAlbum from './components/PhotoAlbum';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showYesModal, setShowYesModal] = useState(false);
  
  // By default, play timro_pratiksha. If letter is open, play i_wanna_be_yours.
  const currentTrack = isLetterOpen ? 'i_wanna_be_yours' : 'timro_pratiksha';

  const handleUserInteraction = () => {
    // Attempt to start audio on first interaction if not playing
    // setIsPlaying(true) is left manual to avoid annoying auto-play on random clicks,
    // but we can set it to true when they click a specific action like "Yes".
  };

  const handleYesClick = () => {
    setIsPlaying(true);
    setShowYesModal(true);
  };

  return (
    <div className="app-container" onClick={handleUserInteraction} style={{ position: 'relative', minHeight: '100vh' }}>
      <FloatingHearts />
      
      {/* Navigation */}
      <nav style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        padding: '2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 20,
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)', fontFamily: "'Playfair Display', serif" }}>
          Dishuu bby ❤️ Himanshu
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <button onClick={() => { setIsLetterOpen(false); setIsAlbumOpen(false); }} className="nav-btn">HOME</button>
          <button onClick={() => { setIsLetterOpen(true); setIsAlbumOpen(false); setIsPlaying(true); }} className="nav-btn">LOVE LETTER</button>
          <button onClick={() => { setIsAlbumOpen(true); setIsLetterOpen(false); setIsPlaying(true); }} className="nav-btn">PHOTO ALBUM</button>
        </div>
      </nav>

      <Hero onYesClick={handleYesClick} />

      <AudioPlayer 
        currentTrack={currentTrack} 
        isPlaying={isPlaying} 
        setIsPlaying={setIsPlaying} 
      />

      <LoveLetter isOpen={isLetterOpen} onClose={() => setIsLetterOpen(false)} />
      
      <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} />

      {/* Yes Modal */}
      <AnimatePresence>
        {showYesModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowYesModal(false)}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(0,0,0,0.8)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 100,
              padding: '2rem'
            }}
          >
            <motion.div
              initial={{ scale: 0.5, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, y: 100 }}
              className="glass-panel"
              style={{ padding: '3rem', textAlign: 'center', maxWidth: '500px' }}
              onClick={e => e.stopPropagation()}
            >
              <h2 style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>I knew it! 🥰</h2>
              <p style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
                You make me the happiest person alive. I love you to the moon and back! Let's build a beautiful future together.
              </p>
              <button 
                onClick={() => setShowYesModal(false)}
                style={{
                  marginTop: '2rem',
                  padding: '0.8rem 2rem',
                  background: 'white',
                  color: 'var(--bg-color)',
                  border: 'none',
                  borderRadius: '50px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <style>{`
        .nav-btn {
          background: transparent;
          border: none;
          color: white;
          font-family: 'Inter', sans-serif;
          font-size: 0.8rem;
          letter-spacing: 2px;
          cursor: pointer;
          transition: color 0.3s;
          text-transform: uppercase;
          font-weight: 500;
        }
        .nav-btn:hover {
          color: var(--primary-color);
        }
      `}</style>
    </div>
  );
}

export default App;
