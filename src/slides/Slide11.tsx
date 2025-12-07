import { motion } from 'framer-motion';
import { SectionTransition } from '@/components/ui';

export default function Slide11({ isActive }: { isActive: boolean }) {
  return (
    <SectionTransition
      number={2}
      title="How Code Actually Executes"
      subtitle="Animated Deep Dive Into Runtime Internals"
      description="Let's break the abstraction layer and see what really happens when you hit 'Run'"
    />
  );
}
