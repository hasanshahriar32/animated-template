'use client';

import { useEffect } from 'react';
import { startMotionKit } from '@/lib/motion/kit';
import { startRuntime } from '@/lib/motion/runtime';

// Starts the page scripts once, after hydration, in the HTML version's order.
// The guard keeps React's development double run (Strict Mode) from adding every listener twice.
let started = false;

export default function Motion() {
  useEffect(() => {
    if (started) return;
    started = true;
    startMotionKit();
    startRuntime();
  }, []);
  return null;
}
