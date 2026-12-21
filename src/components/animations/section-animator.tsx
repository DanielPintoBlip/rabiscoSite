'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface SectionAnimatorProps {
  children: ReactNode;
}

// Slides a section in when it scrolls into view. Uses CSS transitions and
// IntersectionObserver instead of framer-motion to keep the JS bundle small.
// Text stays visible in the static HTML (only the position animates).
const SectionAnimator = ({ children }: SectionAnimatorProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '-100px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-transform duration-700 ease-in-out motion-reduce:transition-none ${
        isVisible ? 'translate-y-0' : 'translate-y-12'
      }`}
    >
      {children}
    </div>
  );
};

export default SectionAnimator;
