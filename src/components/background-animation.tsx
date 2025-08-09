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

// This contour defines the "top" of the money pile.
// The coordinates are percentages of the viewport width and the pile area height.
// The pile area starts from the bottom of the screen and is 2/3 of the height.
const pileContour: [number, number][] = [
  [0, 95],
  [10, 85],
  [20, 78],
  [30, 70],
  [40, 65],
  [50, 62],
  [60, 65],
  [70, 70],
  [80, 78],
  [90, 85],
  [100, 95],
];

const getPileTop = (xPercent: number): number => {
    // Find the two contour points the emoji is between
    let p1: [number, number] | null = null;
    let p2: [number, number] | null = null;

    for (let i = 0; i < pileContour.length - 1; i++) {
        if (xPercent >= pileContour[i][0] && xPercent <= pileContour[i + 1][0]) {
            p1 = pileContour[i];
            p2 = pileContour[i + 1];
            break;
        }
    }

    if (!p1 || !p2) {
      // Default to the bottom if outside the defined contour area for some reason
      return 100;
    }

    // Linear interpolation to find the height at the exact x position
    const t = (xPercent - p1[0]) / (p2[0] - p1[0]);
    const y = p1[1] + t * (p2[1] - p1[1]);

    // This y is the percentage from the top of the pile area
    // The pile area itself is 2/3 of the screen height, from the bottom.
    // So a value of 60 means 60% down from the top of the pile area.
    // We need to convert this to vh units from the top of the screen.
    // Total screen height is 100vh. Pile area height is (2/3)*100vh. Top of pile area is (1/3)*100vh.
    const pileAreaTopVh = 100 / 3;
    const pileAreaHeightVh = 100 * (2/3);
    
    return pileAreaTopVh + (y / 100) * pileAreaHeightVh;
};



export function BackgroundAnimation() {
  const [emojis, setEmojis] = useState<Emoji[]>([]);
  const animationFrameId = useRef<number>();

  const addEmoji = useCallback(() => {
    setEmojis(prevEmojis => {
      // Limit the total number of emojis on screen for performance
      if (prevEmojis.length >= 75) { 
        return prevEmojis;
      }
      
      // 80% chance to fall in the middle, 20% on the sides
      const sideOrCenter = Math.random();
      let xPosition: number;
      if(sideOrCenter < 0.8) {
        // Middle 60%
        xPosition = 20 + Math.random() * 60;
      } else if (sideOrCenter < 0.9) {
        // Left 20%
        xPosition = Math.random() * 20;
      } else {
        // Right 20%
        xPosition = 80 + Math.random() * 20;
      }


      const newEmoji: Emoji = {
        id: Date.now() + Math.random(),
        x: xPosition,
        y: -10, // Start above the screen
        speed: 0.2 + Math.random() * 0.2, // Slightly faster, more variance
        size: 1.5 + Math.random() * 1.5,
        landed: false,
        rotation: Math.random() * 90 - 45, // More rotation
        opacity: 0,
      };

      return [...prevEmojis, newEmoji];
    });
  }, []);

  useEffect(() => {
    // Add emojis at a steady interval
    const intervalId = setInterval(addEmoji, 300); 
    return () => clearInterval(intervalId);
  }, [addEmoji]);

  useEffect(() => {
    const animate = () => {
      setEmojis(prevEmojis => 
        prevEmojis.map(emoji => {
          if (emoji.landed) {
            return emoji;
          }

          const landingY = getPileTop(emoji.x);
          let newY = emoji.y + emoji.speed;
          let landed = false;

          if (newY >= landingY) {
            newY = landingY;
            landed = true;
          }
          
          // Fade in as it falls
          const newOpacity = landed ? 1 : Math.min(1, emoji.opacity + 0.02);
          
          return { ...emoji, y: newY, landed, opacity: newOpacity };
        }).filter(e => e.y < 110 || !e.landed) // Clean up emojis that somehow fall off screen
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
            // Landed money is behind non-landed money
            zIndex: emoji.landed ? 1 : 2
          }}
        >
          💵
        </div>
      ))}
    </div>
  );
}
