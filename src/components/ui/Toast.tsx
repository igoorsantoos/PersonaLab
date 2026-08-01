import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, AlertTriangle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'success',
  onClose,
  duration = 4000
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-brand-success" />,
    error: <AlertTriangle className="w-5 h-5 text-brand-danger" />,
    warning: <AlertTriangle className="w-5 h-5 text-brand-accent" />,
    info: <CheckCircle className="w-5 h-5 text-brand-secondary" />
  };

  const borders = {
    success: 'border-brand-success/30 bg-brand-surface',
    error: 'border-brand-danger/30 bg-brand-surface',
    warning: 'border-brand-accent/30 bg-brand-surface',
    info: 'border-brand-secondary/30 bg-brand-surface'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.95 }}
        className={`flex items-center gap-3 px-5 py-4 border rounded-none shadow-[0_10px_30px_rgba(0,0,0,0.5)] max-w-sm ${borders[type]}`}
      >
        <div className="flex-shrink-0">{icons[type]}</div>
        <p className="text-sm font-sans font-medium text-white flex-grow leading-snug">{message}</p>
        <button
          onClick={onClose}
          className="flex-shrink-0 text-gray-500 hover:text-white transition-colors focus:outline-none"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
};
