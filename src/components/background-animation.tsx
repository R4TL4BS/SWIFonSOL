
"use client";

import { useState, useEffect, useCallback, useRef } from 'react';

interface Emoji {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
  rotation: number;
  opacity: number;
}

export function BackgroundAnimation() {
  const [emojis, setEmojis] = useState<Emoji[]>([]);
  const animationFrameId = useRef<number>();

  const addEmoji = useCallback(() => {
    setEmojis(prevEmojis => {
      // Limit the total number of emojis on screen for performance
      if (prevEmojis.length >= 100) { 
        return prevEmojis;
      }
      
      const newEmoji: Emoji = {
        id: Date.now() + Math.random(),
        x: Math.random() * 100,
        y: -10, // Start above the screen
        speed: 0.2 + Math.random() * 0.3,
        size: 1.5 + Math.random() * 1.5,
        rotation: Math.random() * 90 - 45,
        opacity: 0,
      };

      return [...prevEmojis, newEmoji];
    });
  }, []);

  useEffect(() => {
    // Add emojis at a steady interval
    const intervalId = setInterval(addEmoji, 200); 
    return () => clearInterval(intervalId);
  }, [addEmoji]);

  useEffect(() => {
    const animate = () => {
      setEmojis(prevEmojis => 
        prevEmojis.map(emoji => {
          if (emoji.y > 110) {
            // Reset emoji to the top once it's off-screen
            return {
              ...emoji,
              y: -10,
              x: Math.random() * 100,
              opacity: 0,
            };
          }
          
          const newY = emoji.y + emoji.speed;
          const newOpacity = Math.min(1, emoji.opacity + 0.01); // Slower fade in
          
          return { ...emoji, y: newY, opacity: newOpacity };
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
      className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {emojis.map(emoji => (
        <div
          key={emoji.id}
          className="absolute"
          style={{
            left: `${emoji.x}vw`,
            top: `${emoji.y}vh`,
            fontSize: `${emoji.size}rem`,
            userSelect: 'none',
            transform: `translate(-50%, -50%) rotate(${emoji.rotation}deg)`,
            transition: 'opacity 0.5s ease-in',
            opacity: emoji.opacity,
            zIndex: 1
          }}
        >
          💵
        </div>
      ))}
    </div>
  );
}
