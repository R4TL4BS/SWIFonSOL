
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
}

const MAX_EMOJIS = 200;
const EMOJI_GENERATION_INTERVAL = 100; // ms
const COLLISION_RADIUS_VW = 2.0; // vw, smaller radius for more precise stacking

export function BackgroundAnimation() {
  const [emojis, setEmojis] = useState<Emoji[]>([]);
  const animationFrameId = useRef<number>();

  const addEmoji = useCallback(() => {
    setEmojis(prevEmojis => {
      // Clean up old emojis if we hit the cap
      if (prevEmojis.length >= MAX_EMOJIS) {
        // Find the oldest one (first in the array) and remove it.
        // This prevents the pile from growing indefinitely and causing performance issues.
         const newEmojis = prevEmojis.slice(1);
         return newEmojis;
      }

      // Most icons fall in the center, but some spread to the sides.
      const xPosition = 50 + (Math.random() - 0.5) * (Math.random() * 80);

      const newEmoji: Emoji = {
        id: Date.now() + Math.random(),
        x: xPosition,
        y: -10, // Start from top
        speed: 0.1 + Math.random() * 0.2, // Slightly varied speed
        size: 1.5 + Math.random() * 1.5, // rem
        landed: false,
        rotation: Math.random() * 60 - 30, // Random rotation when landed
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
      setEmojis(prevEmojis => {
        const landedEmojis = prevEmojis.filter(e => e.landed);
        const windowHeight = window.innerHeight;

        return prevEmojis.map(emoji => {
          if (emoji.landed) {
            return emoji;
          }

          let newY = emoji.y + emoji.speed;

          const emojiHeightPx = emoji.size * 16;
          // Floor position in vh units, accounting for emoji size
          const floorPositionVh = 100 - (emojiHeightPx / windowHeight * 100);

          let landingSurfaceVh = floorPositionVh;

          // Find the highest landed emoji directly below the current one
          const landedBelow = landedEmojis
            .filter(landedEmoji => Math.abs(landedEmoji.x - emoji.x) < COLLISION_RADIUS_VW)
            .sort((a, b) => a.y - b.y); // Sort to find the one with the smallest y (highest on screen)

          if (landedBelow.length > 0) {
            const topLandedEmoji = landedBelow[0];
            const topLandedEmojiHeightVh = (topLandedEmoji.size * 16) / windowHeight * 100;
            // The new surface is the top of the landed emoji.
            landingSurfaceVh = topLandedEmoji.y - topLandedEmojiHeightVh * 0.5;
          }

          // If the new position is at or below the landing surface, mark as landed
          if (newY >= landingSurfaceVh) {
            return { ...emoji, y: landingSurfaceVh, landed: true };
          }

          return { ...emoji, y: newY };
        });
      });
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
            transform: `translate(-50%, -50%) rotate(${emoji.landed ? emoji.rotation : 0}deg)`,
            transition: 'transform 0.5s ease-out',
          }}
        >
          💵
        </div>
      ))}
    </div>
  );
}
