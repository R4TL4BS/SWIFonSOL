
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
  pileY: number;
}

const MAX_EMOJIS = 50; 
const EMOJI_GENERATION_INTERVAL = 500;

// Defines the top contour of the money pile image.
// Each point is [x, y] where x is % of screen width and y is % of screen height from the top.
const pileContour: [number, number][] = [
    [0, 100], [10, 95], [20, 88], [25, 84], [30, 80],
    [35, 75], [40, 70], [45, 65], [50, 62], [55, 65],
    [60, 70], [65, 75], [70, 80], [75, 84], [80, 88],
    [90, 95], [100, 100]
];

const getPileTop = (x: number): number => {
    // Find the two contour points the emoji is between
    let p1: [number, number] | null = null;
    let p2: [number, number] | null = null;

    for (let i = 0; i < pileContour.length - 1; i++) {
        if (x >= pileContour[i][0] && x <= pileContour[i + 1][0]) {
            p1 = pileContour[i];
            p2 = pileContour[i + 1];
            break;
        }
    }

    if (!p1 || !p2) {
        return 100; 
    }

    // Linear interpolation to find the height at the exact x position
    const t = (x - p1[0]) / (p2[0] - p1[0]);
    const y = p1[1] + t * (p2[1] - p1[1]);
    return y;
};


export function BackgroundAnimation() {
  const [emojis, setEmojis] = useState<Emoji[]>([]);
  const animationFrameId = useRef<number>();

  const addEmoji = useCallback(() => {
    setEmojis(prevEmojis => {
      if (prevEmojis.length >= MAX_EMOJIS) {
        return prevEmojis;
      }

      const xPosition = 20 + Math.random() * 60; // Concentrated in the middle 60%

      const newEmoji: Emoji = {
        id: Date.now() + Math.random(),
        x: xPosition,
        y: -10,
        speed: 0.1 + Math.random() * 0.1,
        size: 1.5 + Math.random() * 1.5,
        landed: false,
        rotation: Math.random() * 40 - 20,
        opacity: 0,
        pileY: getPileTop(xPosition),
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

          // Check for collision with the pile
          if (newY >= emoji.pileY) {
            return { ...emoji, y: emoji.pileY, landed: true, opacity: newOpacity };
          }
          
          return { ...emoji, y: newY, opacity: newOpacity };
        }).filter(e => e.y < 110) 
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
            zIndex: emoji.landed ? 0 : 1
          }}
        >
          💵
        </div>
      ))}
    </div>
  );
}
