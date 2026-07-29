import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function LoveLetter({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(10, 0, 4, 0.9)',
            backdropFilter: 'blur(10px)',
            zIndex: 50,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '2rem'
          }}
        >
          <motion.div
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="glass-panel"
            style={{
              width: '100%',
              maxWidth: '600px',
              maxHeight: '80vh',
              overflowY: 'auto',
              padding: '3rem',
              position: 'relative',
              background: 'rgba(255, 255, 255, 0.08)'
            }}
          >
            <button 
              onClick={onClose}
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: 'transparent',
                border: 'none',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              <X size={24} />
            </button>

            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--primary-color)', textAlign: 'center' }}>
              My Dearest Dishuu
            </h2>

            <div style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#fff' }}>
              <p style={{ marginBottom: '1rem' }}>
                Since the day you walked into my life, everything changed. You brought light to my darkest days and a smile to my face that refuses to fade.
              </p>
              <p style={{ marginBottom: '1rem' }}>
                I want you to know how deeply I cherish you. Every moment spent with you is a treasure I want to hold onto forever. Your laugh is my favorite sound, and your happiness is my priority.
              </p>
              <p style={{ marginBottom: '1rem' }}>
                As I listen to this song, I realize how much "I wanna be yours". I promise to love you, respect you, and stand by your side through all the seasons of life.
              </p>
              <p style={{ marginBottom: '2rem' }}>
                You are my soulmate, my best friend, and my everything.
              </p>
              
              <p style={{ textAlign: 'right', fontStyle: 'italic', color: 'var(--secondary-color)' }}>
                Forever yours,<br/>
                Himanshu
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
