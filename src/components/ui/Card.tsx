import React from 'react';
import { motion } from 'motion/react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  glow?: boolean;
  id?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = false,
  glow = false,
  id
}) => {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={hoverable ? { y: -2, borderColor: '#D7FF00' } : {}}
      className={`
        bg-brand-surface border border-brand-border rounded-md p-6 transition-all duration-300
        ${glow ? 'shadow-[0_0_30px_rgba(215,255,0,0.05)]' : ''}
        ${hoverable ? 'hover:shadow-[0_4px_30px_rgba(215,255,0,0.08)] cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};
