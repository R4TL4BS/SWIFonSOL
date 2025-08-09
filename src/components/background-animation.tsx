
"use client";

import { useState, useEffect, useCallback } from 'react';

interface Emoji {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
  landed: boolean;
  rotation: number;
}

const MAX_EMOJIS = 200;
const EMOJI_GENERATION_INTERVAL = 200; // ms

export function BackgroundAnimation() {
  const [emojis, setEmojis] = useState<Emoji[]>([]);

  const addEmoji = useCallback(() => {
    setEmojis(prevEmojis => {
      // Remove the oldest landed emoji if we've hit the cap
      if (prevEmojis.length >= MAX_EMOJIS) {
        const oldestLandedIndex = prevEmojis.findIndex(e => e.landed);
        if (oldestLandedIndex !== -1) {
          const newEmojis = [...prevEmojis];
          newEmojis.splice(oldestLandedIndex, 1);
          return newEmojis;
        }
      }

      const newEmoji: Emoji = {
        id: Date.now() + Math.random(),
        // Concentrate in the center (40vw to 60vw)
        x: 40 + Math.random() * 20,
        y: -10, // Start from top
        speed: 0.1 + Math.random() * 0.15,
        size: 1 + Math.random() * 1.5,
        landed: false,
        rotation: Math.random() * 90 - 45,
      };
      return [...prevEmojis, newEmoji];
    });
  }, []);


  useEffect(() => {
    const intervalId = setInterval(addEmoji, EMOJI_GENERATION_INTERVAL);
    return () => clearInterval(intervalId);
  }, [addEmoji]);

  useEffect(() => {
    let animationFrameId: number;

    const animate = () => {
      setEmojis(prevEmojis => 
        prevEmojis.map(emoji => {
          if (emoji.landed) {
            return emoji;
          }

          const newY = emoji.y + emoji.speed;
          
          const emojiHeightRem = emoji.size;
          const emojiHeightPx = emojiHeightRem * 16;
          const floorPositionVh = 100 - (emojiHeightPx / window.innerHeight * 100);

          if (newY >= floorPositionVh) {
            return { ...emoji, y: floorPositionVh, landed: true };
          }

          return { ...emoji, y: newY };
        })
      );
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);


  return (
    <div
      className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden"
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
            opacity: 0.8,
            transform: emoji.landed ? `rotate(${emoji.rotation}deg)` : 'rotate(0deg)',
            transition: 'transform 0.5s ease-out',
            willChange: 'transform, top',
          }}
        >
          💵
        </div>
      ))}
    </div>
  );
}
