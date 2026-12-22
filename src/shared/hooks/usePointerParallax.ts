import { RefObject, useEffect } from "react";

export function usePointerParallax(
  containerRef: RefObject<HTMLElement>,
  strength = 18
): void {
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof window === "undefined" || !window.matchMedia) {
      return undefined;
    }

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFinePointer || prefersReduced) {
      return undefined;
    }

    let rafId: number | null = null;
    let nextX = 0;
    let nextY = 0;

    const flush = () => {
      node.style.setProperty("--px", `${nextX.toFixed(2)}px`);
      node.style.setProperty("--py", `${nextY.toFixed(2)}px`);
      rafId = null;
    };

    const handleMove = (event: MouseEvent) => {
      nextX = (event.clientX / window.innerWidth - 0.5) * strength;
      nextY = (event.clientY / window.innerHeight - 0.5) * strength;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [containerRef, strength]);
}
