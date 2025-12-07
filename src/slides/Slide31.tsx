import { motion } from 'framer-motion';
import { SectionTransition } from '@/components/ui';

export default function Slide31({ isActive }: { isActive: boolean }) {
  return (
    <SectionTransition
      number={4}
      title="JavaScript & TypeScript Internals"
      subtitle="Deep Dive Into the Most Used Language"
      description="Closures, Prototypes, Type System, and the quirks that make JS both loved and hated"
    />
  );
}
