// PlayerSwiperComponents.jsx
import React, { useRef, useState } from "react";
import { useSwipeable } from "react-swipeable";
import { motion as Motion, AnimatePresence } from "framer-motion";

// -----------------------------
// CustomSwiper
// -----------------------------
export function CustomSwiper({
  children,
  onSwipeLeft,
  onSwipeRight,
  canSwipeLeft = true,
  canSwipeRight = true
}) {
  const containerRef = useRef(null);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const threshold = 80;

  const handlers = useSwipeable({
    onSwiped: ({ dir, deltaX }) => {
      if (dir === "Left" && Math.abs(deltaX) > threshold && canSwipeRight) {
        onSwipeRight?.();
      }
      if (dir === "Right" && Math.abs(deltaX) > threshold && canSwipeLeft) {
        onSwipeLeft?.();
      }
      setDragX(0);
      setIsDragging(false);
    },

    onSwiping: ({ deltaX }) => {
      setIsDragging(true);
      setDragX(deltaX * 0.35);
    },

    onSwipeStart: () => setIsDragging(true),
    onSwipeEnd: () => {
      setIsDragging(false);
      setDragX(0);
    },

    trackMouse: true,
    delta: 10
  });

  return (
    <div
      {...handlers}
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none"
    >
      <div
        style={{
          transform: `translateX(${dragX}px)`,
          transition: isDragging
            ? "none"
            : "transform 0.32s cubic-bezier(.22,.9,.2,1)"
        }}
        className="w-full h-full"
      >
        {children}
      </div>
    </div>
  );
}

// -----------------------------
// AnimatedSwiper
// -----------------------------
export function AnimatedSwiper({ children, keyIndex = 0, direction = "left", loading }) {
  const variants = {
    enterFromRight: { x: 120, opacity: 0 },
    enterFromLeft: { x: -120, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exitToLeft: { x: -120, opacity: 0 },
    exitToRight: { x: 120, opacity: 0 }
  };

  const enter = direction === "left" ? "enterFromRight" : "enterFromLeft";
  const exit = direction === "left" ? "exitToLeft" : "exitToRight";

  return (
    <div className="relative w-full h-full overflow-hidden">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/70 z-40">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-transparent border-[#35C5CD]"></div>
        </div>
      )}

      <AnimatePresence mode="wait">
        <Motion.div
          key={keyIndex}
          initial={variants[enter]}
          animate={variants.center}
          exit={variants[exit]}
          transition={{
            x: { type: "spring", stiffness: 260, damping: 28 },
            opacity: { duration: 0.18 }
          }}
          className="absolute inset-0 w-full h-full"
        >
          {children}
        </Motion.div>
      </AnimatePresence>
    </div>
  );
}
