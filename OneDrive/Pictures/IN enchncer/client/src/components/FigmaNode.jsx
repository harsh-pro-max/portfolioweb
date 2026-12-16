import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function FigmaNode({ children, label = "Frame 1", widthLabel = "1272", heightLabel = "450", active = false }) {
  const [hovered, setHovered] = useState(false);
  const isSelected = active || hovered;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative transition-all duration-200"
    >
      {/* Bounding Blue Box */}
      <div
        className={`absolute -inset-2.5 pointer-events-none rounded-lg transition-all duration-150 ${
          isSelected
            ? 'border-2 border-figma-blue shadow-[0_0_15px_rgba(24,160,251,0.2)]'
            : 'border border-transparent'
        }`}
      >
        {isSelected && (
          <>
            {/* Top Dimensions Badge */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-figma-blue text-white text-[11px] font-bold px-2 py-0.5 rounded shadow-md pointer-events-none z-30">
              {widthLabel} × {heightLabel}
            </div>

            {/* Label Tag */}
            <div className="absolute -top-7 left-0 bg-figma-blue text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-t shadow-md pointer-events-none z-30">
              {label}
            </div>

            {/* 4 Corner Selection Handles */}
            <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-figma-blue rounded-sm" />
            <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-figma-blue rounded-sm" />
            <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-figma-blue rounded-sm" />
            <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-figma-blue rounded-sm" />

            {/* Side Handles */}
            <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-figma-blue rounded-sm" />
            <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-figma-blue rounded-sm" />
          </>
        )}
      </div>

      {children}
    </div>
  );
}
