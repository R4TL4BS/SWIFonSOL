"use client";

import { useState, useEffect } from 'react';

interface Emoji {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
  landed: boolean;
  rotation: number;
}

export function BackgroundAnimation() {
  const [emojis, setEmojis] = useState<Emoji[]>([]);
  const [floorY, setFloorY] = useState(100);

  useEffect(() => {
    setFloorY(window.innerHeight);
    const emojiCount = window.innerWidth < 768 ? 25 : 50;
    const newEmojis: Emoji[] = Array.from({ length: emojiCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * -150, // Start further off-screen
      speed: 0.1 + Math.random() * 0.2,
      size: 1 + Math.random() * 1.5,
      landed: false,
      rotation: Math.random() * 90 - 45, // Random rotation between -45 and 45 degrees
    }));
    setEmojis(newEmojis);
  }, []);

  useEffect(() => {
    let animationFrameId: number;

    const animate = () => {
      setEmojis(prevEmojis => 
        prevEmojis.map(emoji => {
          if (emoji.landed) {
            return emoji;
          }

          const newY = emoji.y + emoji.speed;
          
          // Calculate where the "floor" is for this emoji based on its size
          const emojiHeightVh = (emoji.size * 16) / window.innerHeight * 100; // Approximate vh from rem
          const floorPositionVh = 100 - emojiHeightVh;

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
