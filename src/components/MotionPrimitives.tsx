import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export type RevealDirection = 'up' | 'down' | 'left' | 'right';

function getInitialOffset(direction: RevealDirection) {
  switch (direction) {
    case 'left':
      return { x: -32, y: 0 };
    case 'right':
      return { x: 32, y: 0 };
    case 'down':
      return { x: 0, y: -24 };
    case 'up':
    default:
      return { x: 0, y: 24 };
  }
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
}) {
  const offset = getInitialOffset(direction);

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({
  children,
  className = '',
  index = 0,
  direction = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
  direction?: RevealDirection;
}) {
  const offset = getInitialOffset(direction);

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{
        duration: 0.48,
        delay: Math.min(index * 0.055, 0.32),
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageShell({
  children,
  routeKey,
}: {
  children: React.ReactNode;
  routeKey: string;
}) {
  return (
    <motion.main
      key={routeKey}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
      className="min-h-[calc(100vh-5rem)]"
    >
      {children}
    </motion.main>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 bg-[#16804E] origin-left z-50 pointer-events-none"
    />
  );
}
