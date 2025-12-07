import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle } from '@/components/ui';
import { SectionTransition } from '@/components/ui';

export default function Slide2({ isActive }: { isActive: boolean }) {
  return (
    <SectionTransition
      title="Developer Landscape"
      sectionNumber={1}
      totalSections={10}
      color="#ec4899"
    />
  );
}
