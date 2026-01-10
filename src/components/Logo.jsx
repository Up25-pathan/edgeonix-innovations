import React from "react";

const Logo = ({ className = "w-12 h-12" }) => {
  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
    >
      <defs>
        {/* Main gradient (purple → magenta → orange → yellow) */}
        <linearGradient id="edgeNovaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f46e5" />     {/* Indigo/Purple */}
          <stop offset="40%" stopColor="#6366f1" />    {/* Bright Indigo */}
          <stop offset="70%" stopColor="#f97316" />    {/* Orange */}
          <stop offset="100%" stopColor="#fbbf24" />   {/* Yellow/Gold */}
        </linearGradient>
      </defs>

      {/* ---- Fragmented Modern "E" Symbol ---- */}
      <g fill="url(#edgeNovaGrad)" stroke="black" strokeWidth="2">
        {/* Top shards */}
        <path d="M40 25 L110 25 L95 55 L55 55 Z" />
        <path d="M115 25 L150 55 L125 65 L95 55 Z" />

        {/* Middle shards */}
        <path d="M55 75 L130 75 L145 105 L75 105 Z" />
        <path d="M130 75 L160 95 L150 115 L145 105 Z" />

        {/* Bottom shards */}
        <path d="M55 125 L140 125 L160 140 L75 140 Z" />
        <path d="M140 125 L165 150 L140 165 L110 145 Z" />
      </g>
    </svg>
  );
};

export default Logo;
