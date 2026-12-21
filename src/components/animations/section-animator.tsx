'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

interface SectionAnimatorProps {
  children: ReactNode;
}

const SectionAnimator = ({ children }: SectionAnimatorProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: '-100px 0px' });

  const variants = {
    // Keep text visible in the static HTML (search engines, no-JS); only slide in.
    hidden: { opacity: 1, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
};

export default SectionAnimator;
