import React, { useRef, useEffect, useState } from 'react';
import { DrawingTool } from '../types';

interface DrawingLayerProps {
  tool: DrawingTool;
  setTool: (tool: DrawingTool) => void;
  onDrawingStateChange: (isDrawing: boolean) => void;
}

const DrawingLayer: React.FC<DrawingLayerProps> = ({ tool, setTool, onDrawingStateChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showCanvas, setShowCanvas] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      // Check if width or height is 0 to avoid IndexSizeError with getImageData
      if (canvas.width > 0 && canvas.height > 0) {
        try {
          const tempImage = ctx.getImageData(0, 0, canvas.width, canvas.height);
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
          ctx.putImageData(tempImage, 0, 0);
        } catch (e) {
          // Fallback if getImageData still fails for any reason
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
        }
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const startDrawing = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactiveElements = ['BUTTON', 'A', 'INPUT', 'TEXTAREA', 'SELECT', 'LABEL'];
      if (interactiveElements.includes(target.tagName) || target.closest('button') || target.closest('a')) {
        return;
      }

      setIsDrawing(true);
      onDrawingStateChange(true);
      ctx.beginPath();
      ctx.moveTo(e.clientX, e.clientY);
    };

    const draw = (e: MouseEvent) => {
      if (!isDrawing) return;

      // Decreased pencil thickness from 1.5 to 0.8 for an ultra-fine feel
      ctx.lineWidth = tool === DrawingTool.Eraser ? 30 : 0.8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      
      if (tool === DrawingTool.Eraser) {
        ctx.globalCompositeOperation = 'destination-out';
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = 'rgba(49, 62, 103, 0.6)'; // Graphite Gray
      }

      ctx.lineTo(e.clientX, e.clientY);
      ctx.stroke();
    };

    const stopDrawing = () => {
      setIsDrawing(false);
      onDrawingStateChange(false);
    };

    window.addEventListener('mousedown', startDrawing);
    window.addEventListener('mousemove', draw);
    window.addEventListener('mouseup', stopDrawing);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousedown', startDrawing);
      window.removeEventListener('mousemove', draw);
      window.removeEventListener('mouseup', stopDrawing);
    };
  }, [isDrawing, tool, onDrawingStateChange]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        className={`fixed inset-0 pointer-events-none z-40 transition-opacity duration-300 ${showCanvas ? 'opacity-100' : 'opacity-0'}`}
      />
      
      {/* Floating Toolbar */}
      <div className="fixed right-6 bottom-24 z-50 flex flex-col gap-3">
        <div className="bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-2xl border border-gray-100 flex flex-col gap-2">
          <button
            onClick={() => setTool(DrawingTool.Pencil)}
            className={`p-3 rounded-xl transition-all ${tool === DrawingTool.Pencil ? 'bg-brandOrange text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50'}`}
            title="Pencil Tool"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
          </button>
          
          <button
            onClick={() => setTool(DrawingTool.Eraser)}
            className={`p-3 rounded-xl transition-all ${tool === DrawingTool.Eraser ? 'bg-brandRed text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50'}`}
            title="Eraser Tool"
          >
            <rect x="2" y="6" width="20" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
          </button>
          
          <div className="w-full h-px bg-gray-100 my-1" />
          
          <button
            onClick={clearCanvas}
            className="p-3 rounded-xl text-gray-400 hover:bg-red-50 hover:text-brandRed transition-all"
            title="Clear Sketchpad"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
          </button>

          <button
            onClick={() => setShowCanvas(!showCanvas)}
            className={`p-3 rounded-xl transition-all ${!showCanvas ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-50'}`}
            title={showCanvas ? "Hide Sketches" : "Show Sketches"}
          >
            {showCanvas ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default DrawingLayer;