"use client";

import { useEffect, useRef, ReactNode } from "react";

interface SmoothScrollProps {
  children: ReactNode;
}

export const SmoothScroll = ({ children }: SmoothScrollProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(undefined);
  const scrollPositionRef = useRef({
    current: 0,
    target: 0,
  });

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    // Set body and html to allow height calculation
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.height = "100vh";

    let isScrolling = false;

    const updateMaxScroll = () => {
      return scrollContainer.scrollHeight - window.innerHeight;
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      scrollPositionRef.current.target += e.deltaY;
      
      // Clamp target scroll position
      const maxScroll = updateMaxScroll();
      scrollPositionRef.current.target = Math.max(
        0,
        Math.min(scrollPositionRef.current.target, maxScroll)
      );

      if (!isScrolling) {
        isScrolling = true;
        animate();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      let startY = touch.clientY;

      const handleTouchMove = (e: TouchEvent) => {
        const touch = e.touches[0];
        const deltaY = (startY - touch.clientY) * 2;
        startY = touch.clientY;
        
        scrollPositionRef.current.target += deltaY;
        
        const maxScroll = updateMaxScroll();
        scrollPositionRef.current.target = Math.max(
          0,
          Math.min(scrollPositionRef.current.target, maxScroll)
        );

        if (!isScrolling) {
          isScrolling = true;
          animate();
        }
      };

      const handleTouchEnd = () => {
        document.removeEventListener("touchmove", handleTouchMove);
        document.removeEventListener("touchend", handleTouchEnd);
      };

      document.addEventListener("touchmove", handleTouchMove, { passive: false });
      document.addEventListener("touchend", handleTouchEnd);
    };

    const animate = () => {
      const ease = 0.08;
      const delta = scrollPositionRef.current.target - scrollPositionRef.current.current;
      
      scrollPositionRef.current.current += delta * ease;

      if (scrollContainer) {
        scrollContainer.style.transform = `translate3d(0, -${scrollPositionRef.current.current}px, 0)`;
      }

      if (Math.abs(delta) > 0.5) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        isScrolling = false;
        scrollPositionRef.current.current = scrollPositionRef.current.target;
        if (scrollContainer) {
          scrollContainer.style.transform = `translate3d(0, -${scrollPositionRef.current.current}px, 0)`;
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }

      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.height = "";
    };
  }, []);

  return (
    <div
      ref={scrollRef}
      className="fixed left-0 top-0 w-full will-change-transform"
    >
      {children}
    </div>
  );
};
