import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

const thresholds = [25, 50, 75, 100];

export function useScrollDepthEvents(progress: number) {
  const firedRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    thresholds.forEach((threshold) => {
      if (progress >= threshold && !firedRef.current.has(threshold)) {
        firedRef.current.add(threshold);
        trackEvent("scroll_depth", { value: threshold });
      }
    });
  }, [progress]);
}
