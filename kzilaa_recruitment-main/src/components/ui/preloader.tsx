"use client";

import React, { useEffect, useState } from "react";

export const Preloader = () => {
  const [show, setShow] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // 1. Start the Fade Out after 3.5 seconds
    const timer = setTimeout(() => {
      setFading(true);
    }, 3500);

    // 2. Remove from DOM
    const cleanup = setTimeout(() => {
      setShow(false);
    }, 4200);

    return () => {
      clearTimeout(timer);
      clearTimeout(cleanup);
    };
  }, []);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black transition-opacity duration-700 ease-in-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* --------------------------------------------------
          CSS INJECTION
          - Defines the drawing animation
      -------------------------------------------------- */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes draw-text {
          0% {
            stroke-dasharray: 1200;
            stroke-dashoffset: 1200; /* Hidden */
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          100% {
            stroke-dasharray: 1200;
            stroke-dashoffset: 0; /* Fully Drawn */
            opacity: 1;
          }
        }
        
        .animate-drawing {
          animation: draw-text 3s cubic-bezier(0.35, 0, 0.25, 1) forwards;
        }
      `,
        }}
      />

      {/* NOTE: Background Atmosphere Layer Removed.
          The background is now purely the 'bg-black' from the parent div.
      */}

      {/* --------------------------------------------------
          THE DRAWING TEXT
      -------------------------------------------------- */}
      <div className="relative z-10 w-full max-w-6xl px-4">
        <svg viewBox="0 0 800 180" className="w-full h-auto">
          <defs>
            {/* THE KZILLA GRADIENT
               Locked to: Blue -> Green -> Orange
               userSpaceOnUse ensures it spans the whole word perfectly.
            */}
            <linearGradient
              id="kzilla-gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="10%" stopColor="#26baff" /> {/* KZILLA BLUE */}
              <stop offset="50%" stopColor="#54a870" /> {/* KZILLA GREEN */}
              <stop offset="90%" stopColor="#f0634d" /> {/* KZILLA ORANGE */}
            </linearGradient>
          </defs>

          {/* BACK GLOW (The Smudge on the letters themselves) 
              Kept this to make the text look like neon against the pitch black.
          */}
          <text
            x="50%"
            y="50%"
            dominantBaseline="middle"
            textAnchor="middle"
            fill="transparent"
            stroke="url(#kzilla-gradient)"
            strokeWidth="8"
            strokeOpacity="0.6"
            className="animate-drawing font-mono font-black tracking-tighter"
            style={{
              fontSize: "130px",
              filter: "blur(14px)",
            }}
          >
            moz://a
          </text>

          {/* FRONT LINES (The Sharp Drawing) */}
          <text
            x="50%"
            y="50%"
            dominantBaseline="middle"
            textAnchor="middle"
            fill="transparent"
            stroke="url(#kzilla-gradient)"
            strokeWidth="3"
            className="animate-drawing font-mono font-black tracking-tighter"
            style={{ fontSize: "130px" }}
          >
            moz://a
          </text>
        </svg>
      </div>
    </div>
  );
};