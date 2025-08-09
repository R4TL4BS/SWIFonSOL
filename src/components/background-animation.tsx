"use client";

import { useState, useEffect } from 'react';

interface Emoji {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
}

export function BackgroundAnimation() {
  const [emojis, setEmojis] = useState<Emoji[]>([]);

  useEffect(() => {
    const newEmojis: Emoji[] = [];
    const emojiCount = typeof window !== 'undefined' && window.innerWidth < 768 ? 25 : 50;
    for (let i = 0; i < emojiCount; i++) {
      newEmojis.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * -100,
        speed: 0.5 + Math.random() * 1,
        size: 1 + Math.random() * 1.5,
      });
    }
    setEmojis(newEmojis);
  }, []);

  useEffect(() => {
    let animationFrameId: number;

    const animate = () => {
      setEmojis(prevEmojis => {
        return prevEmojis.map(emoji => {
          let newY = emoji.y + emoji.speed;
          if (newY > 110) { // Reset when it goes off screen (100vh + 10)
            newY = Math.random() * -20 - 10;
            emoji.x = Math.random() * 100;
          }
          return { ...emoji, y: newY };
        });
      });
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
            opacity: 0.7,
          }}
        >
          💸
        </div>
      ))}
    </div>
  );
}
