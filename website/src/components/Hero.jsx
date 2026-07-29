import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Hero({ onYesClick }) {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const handleNoHover = () => {
    const randomX = Math.random() * 200 - 100; // random between -100 and 100
    const randomY = Math.random() * 200 - 100; 
    setNoPosition({ x: randomX, y: randomY });
  };

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      zIndex: 10,
      textAlign: 'center',
      padding: '2rem'
    }}>
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', color: 'white' }}
      >
        Will You Marry Me,<br/>
        <span style={{ color: 'var(--primary-color)' }}>Dishuu bby? 💍</span>
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '0.5rem', maxWidth: '600px', lineHeight: '1.6' }}
      >
        You are not just my love. You are my calm, my chaos, my forever.
      </motion.p>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        style={{ fontSize: '1rem', fontStyle: 'italic', color: 'var(--secondary-color)', marginBottom: '3rem' }}
      >
        Tum sirf meri premika nahi ho, tum meri poori duniya ho.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5 }}
        style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}
      >
        <button 
          onClick={onYesClick}
          style={{
            padding: '1rem 3rem',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            background: 'var(--primary-color)',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(255, 51, 102, 0.4)',
            transition: 'transform 0.2s',
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          YES, I WILL ❤️
        </button>

        <motion.button
          animate={{ x: noPosition.x, y: noPosition.y }}
          onMouseEnter={handleNoHover}
          onClick={handleNoHover} // for mobile taps
          style={{
            padding: '1rem 3rem',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            background: 'transparent',
            color: 'white',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '50px',
            cursor: 'pointer',
            position: 'relative'
          }}
        >
          NO 😢
        </motion.button>
      </motion.div>
    </div>
  );
}
