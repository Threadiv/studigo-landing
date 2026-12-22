import { useCallback, useEffect, useRef, useState } from "react";

interface TiltState {
  x: number;
  y: number;
}

export function usePhoneTilt(enabled: boolean) {
  const [tilt, setTilt] = useState<TiltState>({ x: 0, y: 0 });
  const [isLargeScreen, setIsLargeScreen] = useState(true);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const checkViewport = () => {
      if (typeof window === "undefined") return;
      setIsLargeScreen(window.innerWidth >= 640);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport, { passive: true });
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  useEffect(
    () => () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    },
    []
  );

  const onMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (!enabled || !isLargeScreen) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * -14;
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(() => {
          setTilt({ x, y });
          rafRef.current = null;
        });
      }
    },
    [enabled, isLargeScreen]
  );

  const onMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  const transform =
    enabled && isLargeScreen
      ? `rotateY(${tilt.x - 5}deg) rotateX(${tilt.y + 3}deg)`
      : "rotateY(0deg) rotateX(0deg)";

  return { transform, onMouseMove, onMouseLeave };
}
