'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type TextEffectProps = {
  children: ReactNode;
  className?: string;
  preset?: 'fade-in-blur';
  speedSegment?: number;
  delay?: number;
  per?: 'word' | 'char' | 'line';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
};

export function TextEffect({
  children,
  className,
  preset = 'fade-in-blur',
  speedSegment = 0.1,
  delay = 0,
  per = 'word',
  as: Component = 'div',
}: TextEffectProps) {
  const text = typeof children === 'string' ? children : '';

  const getSegments = () => {
    if (per === 'word') return text.split(' ');
    if (per === 'char') return text.split('');
    if (per === 'line') return text.split('\n');
    return [text];
  };

  const segments = getSegments();

  const variants = {
    hidden: {
      opacity: 0,
      filter: 'blur(10px)',
      y: 20,
    },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
    },
  };

  return (
    <Component className={cn(className)}>
      {segments.map((segment, index) => (
        <motion.span
          key={index}
          initial="hidden"
          animate="visible"
          variants={variants}
          transition={{
            duration: 0.8,
            delay: delay + index * speedSegment,
            ease: 'easeOut',
          }}
          className="inline-block"
        >
          {segment}
          {per === 'word' && index < segments.length - 1 && ' '}
        </motion.span>
      ))}
    </Component>
  );
}
