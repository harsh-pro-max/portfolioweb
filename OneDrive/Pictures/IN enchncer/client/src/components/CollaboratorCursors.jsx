import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CURSORS = [
  { id: 1, name: 'Lead Architect', color: '#F24E1E', initX: 200, initY: 300 },
  { id: 2, name: 'UI Specialist', color: '#FF00FF', initX: 800, initY: 200 },
  { id: 3, name: 'Agent #7 (AI Reviewer)', color: '#0ACF83', initX: 600, initY: 600 },
  { id: 4, name: 'Harsh (You)', color: '#18A0FB', initX: 400, initY: 450 }
];

export default function CollaboratorCursors() {
  const [positions, setPositions] = useState(
    CURSORS.map((c) => ({ x: c.initX, y: c.initY }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setPositions((prev) =>
        prev.map((pos) => ({
          x: Math.max(50, Math.min(window.innerWidth - 150, pos.x + (Math.random() - 0.5) * 160)),
          y: Math.max(100, Math.min(window.innerHeight - 100, pos.y + (Math.random() - 0.5) * 120))
        }))
      );
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden hidden md:block">
      {CURSORS.map((cursor, idx) => (
        <motion.div
          key={cursor.id}
          className="absolute top-0 left-0 flex items-center gap-1"
          animate={{ x: positions[idx].x, y: positions[idx].y }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
        >
          {/* Cursor Icon SVG */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={cursor.color}
            className="drop-shadow-md transform -rotate-45"
          >
            <path d="M3 3l7 18 3-7 7-3L3 3z" />
          </svg>

          {/* Name Tag */}
          <div
            className="px-2 py-0.5 rounded text-[11px] font-semibold text-white shadow-sm whitespace-nowrap"
            style={{ backgroundColor: cursor.color }}
          >
            {cursor.name}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
