'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AddToCartButton({
  onAdd,
  className = '',
}: {
  onAdd: () => Promise<void> | void;
  className?: string;
}) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');

  const handleClick = async () => {
    if (status !== 'idle') return;
    setStatus('loading');
    await onAdd();
    setStatus('done');
    setTimeout(() => setStatus('idle'), 1500);
  };

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.94 }}
      className={`btn-gold relative overflow-hidden ${className}`}
    >
      <AnimatePresence mode="wait">
        {status === 'idle' && (
          <motion.span key="idle" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            Add to Cart
          </motion.span>
        )}
        {status === 'loading' && (
          <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            Adding...
          </motion.span>
        )}
        {status === 'done' && (
          <motion.span key="done" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            ✓ Added
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
