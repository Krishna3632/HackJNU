"use client";

import { cn } from "@/lib/utils";
import React from "react";

export const BackgroundBeams = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-0 overflow-hidden",
        className
      )}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
            <stop offset="50%" stopColor="rgba(147, 51, 234, 0.1)" />
            <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
          </linearGradient>
        </defs>
        <g>
          <line
            x1="10%"
            y1="0%"
            x2="10%"
            y2="100%"
            stroke="url(#beam-gradient)"
            strokeWidth="2"
            className="animate-beam"
          />
          <line
            x1="30%"
            y1="0%"
            x2="30%"
            y2="100%"
            stroke="url(#beam-gradient)"
            strokeWidth="2"
            className="animate-beam"
            style={{ animationDelay: "2s" }}
          />
          <line
            x1="50%"
            y1="0%"
            x2="50%"
            y2="100%"
            stroke="url(#beam-gradient)"
            strokeWidth="2"
            className="animate-beam"
            style={{ animationDelay: "4s" }}
          />
          <line
            x1="70%"
            y1="0%"
            x2="70%"
            y2="100%"
            stroke="url(#beam-gradient)"
            strokeWidth="2"
            className="animate-beam"
            style={{ animationDelay: "1s" }}
          />
          <line
            x1="90%"
            y1="0%"
            x2="90%"
            y2="100%"
            stroke="url(#beam-gradient)"
            strokeWidth="2"
            className="animate-beam"
            style={{ animationDelay: "3s" }}
          />
        </g>
      </svg>
    </div>
  );
};
