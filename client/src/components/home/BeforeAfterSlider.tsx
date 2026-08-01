import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, MoveHorizontal } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <section className="py-24 bg-pearl-100 dark:bg-obsidian-900 border-y border-zinc-200 dark:border-gold-500/20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Motion Comparison
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white">
            Static Photos vs. Cinematic Video Motion
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-sans">
            Your existing photography already has the story. We bring it to life with motion, light, depth, and sound.
          </p>
        </div>

        {/* Draggable Slider Container */}
        <div
          ref={containerRef}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative max-w-5xl mx-auto aspect-[16/9] rounded-2xl overflow-hidden border border-zinc-300 dark:border-gold-500/30 shadow-2xl select-none cursor-ew-resize"
        >
          {/* AFTER Image/Video Layer (Background - Right Side) */}
          <div className="absolute inset-0 w-full h-full">
            <video
              src="http://localhost:5000/uploads/file-1785584146760-180259141.mp4"
              poster="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80"
              autoPlay
              loop
              muted
              playsInline
              crossOrigin="anonymous"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 right-6 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-gold-500 text-obsidian-950 shadow-glow-gold backdrop-blur-md">
              After: Cinematic Motion Video
            </div>
          </div>

          {/* BEFORE Static Image Layer (Clipped - Left Side) */}
          <div
            className="absolute inset-0 w-full h-full overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            <img
              src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80"
              alt="Static Property Photo"
              className="absolute top-0 left-0 max-w-none h-full object-cover"
              style={{ width: containerRef.current ? containerRef.current.clientWidth : '100%' }}
            />
            <div className="absolute bottom-6 left-6 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-black/70 text-zinc-300 border border-white/20 backdrop-blur-md">
              Before: Static Property Photo
            </div>
          </div>

          {/* Divider Line & Drag Handle */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-gold-400 z-30"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold-500 text-obsidian-950 flex items-center justify-center shadow-glow-gold">
              <MoveHorizontal className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400 mt-6">
          Drag the handle across to experience the FRAMEHOUSE motion transformation.
        </p>
      </div>
    </section>
  );
};
