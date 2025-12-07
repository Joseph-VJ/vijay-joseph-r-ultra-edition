import { motion } from 'framer-motion';
import { SectionTransition } from '@/components/ui';

export default function Slide21({ isActive }: { isActive: boolean }) {
  return (
    <SectionTransition
      number={3}
      title="The Language Wars"
      subtitle="Animated Performance Battles & Real Comparisons"
      description="JavaScript vs TypeScript vs Rust vs Go vs Python vs Java – Let the benchmarks speak"
    />
  );
}
