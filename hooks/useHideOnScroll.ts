// hooks/useHideOnScroll.ts
"use client";

import { useEffect, useState } from "react";

type ScrollDirection = "up" | "down";

interface UseHideOnScrollResult {
  hidden: boolean;
  direction: ScrollDirection;
  isPinned: boolean;
}

export function useHideOnScroll(threshold = 80): UseHideOnScrollResult {
  const [hidden, setHidden] = useState(false);
  const [direction, setDirection] = useState<ScrollDirection>("up");
  const [isPinned, setIsPinned] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return; // SSR guard

    let lastScrollY = window.scrollY;
    let ticking = false;

    const update = () => {
      const scrollY = window.scrollY;

      if (Math.abs(scrollY - lastScrollY) < 5) {
        // Ignore micro scrolls
        ticking = false;
        return;
      }

      if (scrollY > lastScrollY && scrollY > threshold) {
        // Down
        setDirection("down");
        setHidden(true);
        setIsPinned(false);
      } else if (scrollY < lastScrollY) {
        // Up
        setDirection("up");
        setHidden(false);
        setIsPinned(true);
      }

      lastScrollY = scrollY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return { hidden, direction, isPinned };
}
