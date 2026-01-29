import { useEffect, useRef, useState } from "react";

type RevealOptions = IntersectionObserverInit & {
  once?: boolean;
};

export function useReveal(options: RevealOptions = {}) {
  const { once = true, ...observerOptions } = options;
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (once) {
          observer.disconnect();
        }
      } else if (!once) {
        setIsVisible(false);
      }
    }, observerOptions);

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, observerOptions]);

  return { ref, isVisible };
}
