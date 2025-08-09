
"use client";

import { useState, useEffect, useCallback, useRef } from 'react';

interface Emoji {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
  landed: boolean;
  rotation: number;
  opacity: number;
}

const MAX_EMOJIS = 50; 
const EMOJI_GENERATION_INTERVAL = 500;
const PILE_TOP_VH = 65; // Estimated top of the money pile in vh units

export function BackgroundAnimation() {
  const [emojis, setEmojis] = useState<Emoji[]>([]);
  const animationFrameId = useRef<number>();

  const addEmoji = useCallback(() => {
    setEmojis(prevEmojis => {
      if (prevEmojis.length >= MAX_EMOJIS) {
        return prevEmojis;
      }

      const xPosition = 40 + Math.random() * 20;

      const newEmoji: Emoji = {
        id: Date.now() + Math.random(),
        x: xPosition,
        y: -10,
        speed: 0.1 + Math.random() * 0.1,
        size: 1.5 + Math.random() * 1.5,
        landed: false,
        rotation: Math.random() * 40 - 20,
        opacity: 0, 
      };
      return [...prevEmojis, newEmoji];
    });
  }, []);

  useEffect(() => {
    const intervalId = setInterval(addEmoji, EMOJI_GENERATION_INTERVAL);
    return () => clearInterval(intervalId);
  }, [addEmoji]);

  useEffect(() => {
    const animate = () => {
      setEmojis(prevEmojis => 
        prevEmojis.map(emoji => {
          if (emoji.landed) {
            return emoji;
          }

          let newY = emoji.y + emoji.speed;
          let newOpacity = Math.min(1, emoji.opacity + 0.05);

          if (newY >= PILE_TOP_VH + Math.random() * 10) {
            return { ...emoji, y: newY, landed: true, opacity: newOpacity };
          }
          
          return { ...emoji, y: newY, opacity: newOpacity };
        }).filter(e => e.y < 110) // Clean up emojis that have fallen off screen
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
      className="fixed top-0 left-0 w-full h-full -z-0 overflow-hidden"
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
            transform: `translate(-50%, -50%) rotate(${emoji.landed ? emoji.rotation : 0}deg)`,
            transition: 'transform 0.5s ease-out, opacity 0.5s ease-in',
            opacity: emoji.opacity,
          }}
        >
          💵
        </div>
      ))}
    </div>
  );
}
