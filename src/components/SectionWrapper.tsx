'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, CSSProperties } from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
}

export default function SectionWrapper({ children, className = '', style, id }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.section
      id={id}
      ref={ref}
      style={style}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
