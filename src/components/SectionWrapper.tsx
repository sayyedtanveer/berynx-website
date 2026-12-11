'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, CSSProperties } from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
}

export default function SectionWrapper({ children, className = '', style, id }: Props) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-64px' });

  return (
    <motion.section
      id={id}
      ref={ref}
      style={style}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
