import React, { useEffect, useRef, useState } from 'react';

/**
 * Smooth scroll-reveal wrapper using IntersectionObserver.
 * Reveals children once when scrolled into view and respects reduced-motion preferences.
 */
export default function Reveal({
  children,
  delay = 0,
  duration = 650,
  variant = 'up', // 'up' | 'fade' | 'scale'
  className = '',
  style = {},
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window)
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || isVisible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.04,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <div
      ref={ref}
      className={`dpsc-reveal dpsc-reveal-${variant} ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

