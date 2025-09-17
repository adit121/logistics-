import React, { useEffect, useRef } from 'react';
export function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Don't apply custom cursor on mobile/tablet devices
    if (typeof window === 'undefined' || window.innerWidth < 768) {
      return;
    }
    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;
    let mouseX = 0;
    let mouseY = 0;
    let dotX = 0;
    let dotY = 0;
    let ringX = 0;
    let ringY = 0;
    let isPointer = false;
    let animationFrameId: number;
    let isScrolling = false;
    let scrollTimeout: NodeJS.Timeout;
    // Throttle variable for pointer checking
    let lastCheckTime = 0;
    const mouseMoveHandler = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Only check for pointer elements if we're not currently scrolling
      // and enough time has passed since last check (50ms instead of 100ms)
      const now = Date.now();
      if (!isScrolling && now - lastCheckTime > 50) {
        lastCheckTime = now;
        // Check if cursor is over a clickable element
        const target = e.target as HTMLElement;
        const newIsPointer = target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a') || window.getComputedStyle(target).cursor === 'pointer';
        if (newIsPointer !== isPointer) {
          isPointer = newIsPointer;
        }
      }
    };
    const mouseEnterHandler = () => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    };
    const mouseLeaveHandler = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };
    // Track scrolling to temporarily simplify cursor during scroll
    const scrollHandler = () => {
      isScrolling = true;
      // Clear the timeout if it's already set
      if (scrollTimeout) clearTimeout(scrollTimeout);
      // Set a timeout to detect when scrolling stops
      scrollTimeout = setTimeout(() => {
        isScrolling = false;
      }, 100);
    };
    const render = () => {
      // Significantly increased acceleration for more immediate movement
      // Using different values for scrolling vs not scrolling
      const dotAcceleration = isScrolling ? 0.9 : 0.8;
      const ringAcceleration = isScrolling ? 0.8 : 0.7;
      dotX += (mouseX - dotX - 6) * dotAcceleration;
      dotY += (mouseY - dotY - 6) * dotAcceleration;
      ringX += (mouseX - ringX - 48) * ringAcceleration;
      ringY += (mouseY - ringY - 48) * ringAcceleration;
      // Apply the transforms
      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) scale(${isPointer ? 1.5 : 1})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${isPointer ? 1.2 : 1})`;
      animationFrameId = requestAnimationFrame(render);
    };
    document.addEventListener('mousemove', mouseMoveHandler, {
      passive: true
    });
    document.addEventListener('mouseenter', mouseEnterHandler);
    document.addEventListener('mouseleave', mouseLeaveHandler);
    document.addEventListener('scroll', scrollHandler, {
      passive: true
    });
    // Set initial position to mouse position to avoid initial jump
    if (document.hasFocus()) {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    }
    // Start animation loop
    animationFrameId = requestAnimationFrame(render);
    // Cleanup
    return () => {
      document.removeEventListener('mousemove', mouseMoveHandler);
      document.removeEventListener('mouseenter', mouseEnterHandler);
      document.removeEventListener('mouseleave', mouseLeaveHandler);
      document.removeEventListener('scroll', scrollHandler);
      clearTimeout(scrollTimeout);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  // Don't render on mobile
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    return null;
  }
  return <>
      <div ref={cursorDotRef} className="fixed top-0 left-0 pointer-events-none z-50 w-6 h-6 rounded-full bg-[#FF3A3A] opacity-0" style={{
      transform: 'translate3d(-100px, -100px, 0)',
      transition: 'opacity 0.2s ease',
      willChange: 'transform'
    }} />
      <div ref={cursorRingRef} className="fixed top-0 left-0 pointer-events-none z-40 w-24 h-24 rounded-full bg-[#FF3A3A]/20 opacity-0" style={{
      transform: 'translate3d(-100px, -100px, 0)',
      transition: 'opacity 0.2s ease',
      willChange: 'transform'
    }} />
      <style jsx global>{`
        body {
          cursor: none;
        }
        @media (max-width: 768px) {
          body {
            cursor: auto;
          }
        }
      `}</style>
    </>;
}