import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-enabled');

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible((prev) => (prev ? prev : true));

      const target = e.target;
      const interactiveEl = target?.closest?.(
        'a, button, input, textarea, select, [role="button"], [data-cursor="pointer"]'
      );
      setIsInteractive(Boolean(interactiveEl));
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {/* Outer spring ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isInteractive ? 1.55 : 1,
          borderColor: isInteractive
            ? 'rgba(34, 211, 238, 0.75)'
            : 'rgba(139, 92, 246, 0.55)',
          backgroundColor: isInteractive
            ? 'rgba(34, 211, 238, 0.08)'
            : 'rgba(139, 92, 246, 0.03)',
        }}
        transition={{ duration: 0.18 }}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border backdrop-blur-[1px]"
      />
      {/* Precision center dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isInteractive ? 0.55 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.9)]"
      />
    </div>
  );
}
