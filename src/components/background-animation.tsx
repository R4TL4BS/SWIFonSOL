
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
const EMOJI_GENERATION_INTERVAL = 150; // ms, faster generation
const COLLISION_RADIUS_VW = 2.5; // vw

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
      
      // Skew distribution towards the center but allow for wider spread
      const randomFactor = Math.random() < 0.75 ? Math.random() : 1;
      const xPosition = 50 + (Math.random() - 0.5) * 60 * randomFactor;


      const newEmoji: Emoji = {
        id: Date.now() + Math.random(),
        x: xPosition,
        y: -10, // Start from top
        speed: 0.1 + Math.random() * 0.15,
        size: 1.5 + Math.random() * 1.5,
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
      setEmojis(prevEmojis => {
        const landedEmojis = prevEmojis.filter(e => e.landed);

        return prevEmojis.map(emoji => {
          if (emoji.landed) {
            return emoji;
          }

          const newY = emoji.y + emoji.speed;
          
          const emojiHeightRem = emoji.size;
          const emojiHeightPx = emojiHeightRem * 16;
          // The floor position in vh units, taking the emoji's own height into account
          const floorPositionVh = 100 - (emojiHeightPx / window.innerHeight * 100);

          // Check for collision with landed emojis directly below
          const landedBelow = landedEmojis
            .filter(landedEmoji => Math.abs(landedEmoji.x - emoji.x) < COLLISION_RADIUS_VW)
            .sort((a, b) => b.y - a.y); // Sort to get the highest one first

          let landingSurfaceVh = floorPositionVh;
          if (landedBelow.length > 0) {
            const topLandedEmoji = landedBelow[0];
            // The surface is the top of the emoji below.
            // Since y is the top of the emoji, this is simply its y coordinate.
             const topLandedEmojiHeightVh = (topLandedEmoji.size * 16) / window.innerHeight * 100;
             landingSurfaceVh = topLandedEmoji.y - topLandedEmojiHeightVh / 2;
          }

          // If the new position is at or below the landing surface, mark it as landed
          if (newY >= landingSurfaceVh) {
            return { ...emoji, y: landingSurfaceVh, landed: true };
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
            opacity: 0.9,
            transform: `translate(-50%, -50%) ${emoji.landed ? `rotate(${emoji.rotation}deg)` : 'rotate(0deg)'}`,
            transition: 'transform 0.5s ease-out, top 0.1s linear',
            willChange: 'transform, top',
          }}
        >
          💵
        </div>
      ))}
    </div>
  );
}
