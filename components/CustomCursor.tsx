import React, { useState, useEffect } from 'react';
import { DrawingTool } from '../types';

interface CustomCursorProps {
  tool: DrawingTool;
  isDrawing: boolean;
}

const CustomCursor: React.FC<CustomCursorProps> = ({ tool, isDrawing }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) {
      setIsVisible(true);
    }

    const onMouseMove = (e: MouseEvent) => {
      window.requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[9999] transition-opacity duration-300 ease-out select-none"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        willChange: 'transform',
      }}
    >
      {tool === DrawingTool.Pencil ? (
        <div 
          className={`relative transform transition-transform duration-150 ${isDrawing ? '-rotate-45 scale-90' : '-rotate-12'} drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]`}
          style={{ left: '-3px', top: '-29px' }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z" fill="#FFD700" stroke="white" strokeWidth="1.5" />
            <path d="M17 3a2.85 2.83 0 1 1 4 4" stroke="#E21E26" strokeWidth="3" strokeLinecap="round" />
            <path d="m15 5 4 4" stroke="white" strokeWidth="1.5" />
            <path d="M2 22L3.5 20.5" stroke="#313E67" strokeWidth="2.5" />
          </svg>
        </div>
      ) : (
        <div 
          className="relative drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]"
          style={{ left: '-12px', top: '-12px' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="6" width="20" height="12" rx="3" fill="#FFB6C1" stroke="white" strokeWidth="2" />
            <path d="M14 6v12" stroke="white" strokeWidth="1" strokeDasharray="2 2" />
          </svg>
        </div>
      )}
    </div>
  );
};

export default CustomCursor;