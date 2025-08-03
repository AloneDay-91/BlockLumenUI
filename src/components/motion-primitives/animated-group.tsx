'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type AnimatedGroupProps = {
  children: ReactNode;
  className?: string;
  variants?: any;
};

export function AnimatedGroup({
  children,
  className,
  variants,
}: AnimatedGroupProps) {
  const defaultVariants = {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: 0.3,
        },
      },
    },
    item: {
      hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
      visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
          duration: 0.6,
          ease: 'easeOut',
        },
      },
    },
  };

  const finalVariants = variants || defaultVariants;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={finalVariants.container}
      className={cn(className)}
    >
      {Array.isArray(children) ? (
        children.map((child, index) => (
          <motion.div key={index} variants={finalVariants.item}>
            {child}
          </motion.div>
        ))
      ) : (
        <motion.div variants={finalVariants.item}>
          {children}
        </motion.div>
      )}
    </motion.div>
  );
}
