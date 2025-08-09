
"use client";

import { useState, useEffect, useCallback, useRef } from 'react';

interface Emoji {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
  rotation: number;
}

export function BackgroundAnimation() {
  const [emojis, setEmojis] = useState<Emoji[]>([]);
  const animationFrameId = useRef<number>();
  const containerRef = useRef<HTMLDivElement>(null);

  const addEmoji = useCallback(() => {
    // Limit the total number of emojis on screen for performance
    if (emojis.length >= 50) return;
    
    const newEmoji: Emoji = {
      id: Date.now() + Math.random(),
      x: Math.random() * 100,
      y: -10, // Start above the screen
      speed: 0.15 + Math.random() * 0.25, // Slower, more varied speed
      size: 1.5 + Math.random() * 1.5,
      rotation: Math.random() * 90 - 45,
    };
    
    setEmojis(prev => [...prev, newEmoji]);
  }, [emojis.length]);

  useEffect(() => {
    const intervalId = setInterval(addEmoji, 300); // Add emojis less frequently
    return () => clearInterval(intervalId);
  }, [addEmoji]);

  useEffect(() => {
    const animate = () => {
      setEmojis(prevEmojis =>
        prevEmojis.map(emoji => {
          let newY = emoji.y + emoji.speed;
          
          // Reset emoji if it's off-screen
          if (newY > 110) {
            newY = -10;
          }
          
          return { ...emoji, y: newY };
        }).filter(Boolean) as Emoji[]
      );
      animationFrameId.current = requestAnimationFrame(animate);
    };

    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      if(animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {emojis.map(emoji => (
        <div
          key={emoji.id}
          className="absolute will-change-transform" // Performance hint for the browser
          style={{
            left: `${emoji.x}vw`,
            top: `${emoji.y}vh`,
            fontSize: `${emoji.size}rem`,
            userSelect: 'none',
            transform: `translate3d(-50%, -50%, 0) rotate(${emoji.rotation}deg)`, // Use translate3d for hardware acceleration
            opacity: 0.8,
            zIndex: 1
          }}
        >
          💵
        </div>
      ))}
    </div>
  );
}
