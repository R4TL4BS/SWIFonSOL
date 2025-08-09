import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      {...props}
      aria-label="SWIF Logo"
    >
      <g>
        {/* Beanie */}
        <path d="M 30,40 C 20,30 80,30 70,40 Q 50,20 30,40 Z" fill="#29ABE2" />
        <path d="M 25,40 Q 50,55 75,40 L 75,45 Q 50,60 25,45 Z" fill="#29ABE2" />
        <circle cx="50" cy="28" r="5" fill="#FFFFFF" />

        {/* Dog Face */}
        <path
          d="M 20,45 C 10,80 90,80 80,45 C 90,60 70,95 50,95 C 30,95 10,60 20,45 Z"
          fill="#A0522D"
        />
        {/* Eyes */}
        <circle cx="35" cy="60" r="5" fill="#000000" />
        <circle cx="65" cy="60" r="5" fill="#000000" />
        {/* Nose */}
        <path d="M 45,75 Q 50,85 55,75 Z" fill="#000000" />
      </g>
    </svg>
  );
}
