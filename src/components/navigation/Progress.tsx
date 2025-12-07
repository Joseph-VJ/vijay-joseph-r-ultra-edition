import { motion } from 'framer-motion';
import { usePresentationStore } from '@/store';
import { getSectionBySlide, getSlideProgress, getSectionProgress, SECTIONS } from '@/constants/slides';
import { cn } from '@/lib/utils';

export function ProgressBar() {
  const { currentSlide, totalSlides, showProgress } = usePresentationStore();

  if (!showProgress) return null;

  const section = getSectionBySlide(currentSlide);
  const totalProgress = getSlideProgress(currentSlide);
  const sectionProgress = getSectionProgress(currentSlide);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pointer-events-none">
      {/* Section progress */}
      <div className="max-w-4xl mx-auto space-y-2">
        {/* Section title */}
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-white/60">{section.title}</span>
          <span className="text-white/40">{Math.round(sectionProgress)}%</span>
        </div>

        {/* Section progress bar */}
        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: section.color }}
            initial={{ width: 0 }}
            animate={{ width: `${sectionProgress}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </div>

        {/* Total progress (thin line) */}
        <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyber-violet-500 via-neon-pink-500 to-matrix-green-500"
            initial={{ width: 0 }}
            animate={{ width: `${totalProgress}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  );
}

export function SlideCounter() {
  const { currentSlide, totalSlides, showSlideNumber } = usePresentationStore();

  if (!showSlideNumber) return null;

  const section = getSectionBySlide(currentSlide);

  return (
    <motion.div
      className="fixed bottom-4 right-4 z-50 flex items-center gap-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      {/* Section indicator */}
      <div
        className="px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md"
        style={{
          backgroundColor: `${section.color}20`,
          border: `1px solid ${section.color}40`,
          color: section.color,
        }}
      >
        {section.title}
      </div>

      {/* Slide number */}
      <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 backdrop-blur-md border border-white/10">
        <span className="text-white font-mono text-sm font-bold">{currentSlide}</span>
        <span className="text-white/40 font-mono text-xs">/</span>
        <span className="text-white/40 font-mono text-xs">{totalSlides}</span>
      </div>
    </motion.div>
  );
}

export function SectionIndicator() {
  const { currentSlide, goToSection } = usePresentationStore();
  const currentSection = getSectionBySlide(currentSlide);

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
      {SECTIONS.map((section) => {
        const isActive = section.id === currentSection.id;
        const isPast = section.endSlide < currentSlide;

        return (
          <button
            key={section.id}
            onClick={() => goToSection(section.id)}
            className={cn(
              'group relative w-3 h-3 rounded-full transition-all duration-300',
              isActive ? 'scale-125' : 'scale-100 hover:scale-110'
            )}
            title={section.title}
          >
            {/* Background */}
            <div
              className={cn(
                'absolute inset-0 rounded-full transition-all duration-300',
                isActive
                  ? 'opacity-100'
                  : isPast
                  ? 'opacity-60'
                  : 'opacity-30 group-hover:opacity-50'
              )}
              style={{ backgroundColor: section.color }}
            />

            {/* Glow for active */}
            {isActive && (
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: section.color }}
                animate={{
                  boxShadow: [
                    `0 0 0 0 ${section.color}00`,
                    `0 0 0 8px ${section.color}40`,
                    `0 0 0 0 ${section.color}00`,
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}

            {/* Tooltip */}
            <div
              className={cn(
                'absolute left-6 top-1/2 -translate-y-1/2 px-2 py-1 rounded',
                'text-xs font-medium whitespace-nowrap',
                'opacity-0 group-hover:opacity-100 transition-opacity duration-200',
                'pointer-events-none'
              )}
              style={{
                backgroundColor: `${section.color}20`,
                border: `1px solid ${section.color}40`,
                color: section.color,
              }}
            >
              {section.title}
            </div>
          </button>
        );
      })}
    </div>
  );
}
