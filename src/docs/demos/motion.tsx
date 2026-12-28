'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Badge, Button } from '@/ui';

export function MotionDemo() {
  const [shown, setShown] = useState(true);
  return (
    <div className="flex h-24 flex-col items-center gap-4">
      <Button variant="secondary" onClick={() => setShown(!shown)}>
        {shown ? 'Remove the badge' : 'Add the badge'}
      </Button>
      <AnimatePresence>
        {shown && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
          >
            <Badge tone="accent">3 customers selected</Badge>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
