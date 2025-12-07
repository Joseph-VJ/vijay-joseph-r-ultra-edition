import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { TOTAL_SLIDES, getSectionBySlide, SECTIONS } from '@/constants/slides';
import type { SectionType } from '@/types';

interface PresentationState {
  // Navigation
  currentSlide: number;
  totalSlides: number;
  isAnimating: boolean;
  direction: 'forward' | 'backward';
  
  // Section tracking
  currentSection: SectionType;
  
  // UI State
  isMenuOpen: boolean;
  isHelpOpen: boolean;
  isExportModalOpen: boolean;
  isFullscreen: boolean;
  
  // Settings
  autoPlay: boolean;
  autoPlayInterval: number;
  showProgress: boolean;
  showSlideNumber: boolean;
  enableAnimations: boolean;
  
  // Actions
  goToSlide: (slideNumber: number) => void;
  nextSlide: () => void;
  prevSlide: () => void;
  firstSlide: () => void;
  lastSlide: () => void;
  goToSection: (sectionId: SectionType) => void;
  
  setIsAnimating: (isAnimating: boolean) => void;
  setMenuOpen: (isOpen: boolean) => void;
  setHelpOpen: (isOpen: boolean) => void;
  setExportModalOpen: (isOpen: boolean) => void;
  toggleFullscreen: () => void;
  
  setAutoPlay: (autoPlay: boolean) => void;
  setAutoPlayInterval: (interval: number) => void;
  setShowProgress: (show: boolean) => void;
  setShowSlideNumber: (show: boolean) => void;
  setEnableAnimations: (enable: boolean) => void;
}

export const usePresentationStore = create<PresentationState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentSlide: 1,
      totalSlides: TOTAL_SLIDES,
      isAnimating: false,
      direction: 'forward',
      currentSection: 'intro',
      
      isMenuOpen: false,
      isHelpOpen: false,
      isExportModalOpen: false,
      isFullscreen: false,
      
      autoPlay: false,
      autoPlayInterval: 5000,
      showProgress: true,
      showSlideNumber: true,
      enableAnimations: true,
      
      // Navigation actions
      goToSlide: (slideNumber: number) => {
        const { currentSlide, isAnimating } = get();
        if (isAnimating) return;
        
        const targetSlide = Math.max(1, Math.min(slideNumber, TOTAL_SLIDES));
        if (targetSlide === currentSlide) return;
        
        const direction = targetSlide > currentSlide ? 'forward' : 'backward';
        const section = getSectionBySlide(targetSlide);
        
        set({
          currentSlide: targetSlide,
          direction,
          currentSection: section.id,
          isAnimating: true,
        });
        
        // Reset animation lock after transition
        setTimeout(() => set({ isAnimating: false }), 500);
      },
      
      nextSlide: () => {
        const { currentSlide, goToSlide } = get();
        if (currentSlide < TOTAL_SLIDES) {
          goToSlide(currentSlide + 1);
        }
      },
      
      prevSlide: () => {
        const { currentSlide, goToSlide } = get();
        if (currentSlide > 1) {
          goToSlide(currentSlide - 1);
        }
      },
      
      firstSlide: () => {
        get().goToSlide(1);
      },
      
      lastSlide: () => {
        get().goToSlide(TOTAL_SLIDES);
      },
      
      goToSection: (sectionId: SectionType) => {
        const section = SECTIONS.find((s) => s.id === sectionId);
        if (section) {
          get().goToSlide(section.startSlide);
        }
      },
      
      // UI actions
      setIsAnimating: (isAnimating: boolean) => set({ isAnimating }),
      setMenuOpen: (isOpen: boolean) => set({ isMenuOpen: isOpen }),
      setHelpOpen: (isOpen: boolean) => set({ isHelpOpen: isOpen }),
      setExportModalOpen: (isOpen: boolean) => set({ isExportModalOpen: isOpen }),
      
      toggleFullscreen: () => {
        const { isFullscreen } = get();
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen();
          set({ isFullscreen: true });
        } else {
          document.exitFullscreen();
          set({ isFullscreen: false });
        }
      },
      
      // Settings actions
      setAutoPlay: (autoPlay: boolean) => set({ autoPlay }),
      setAutoPlayInterval: (interval: number) => set({ autoPlayInterval: interval }),
      setShowProgress: (show: boolean) => set({ showProgress: show }),
      setShowSlideNumber: (show: boolean) => set({ showSlideNumber: show }),
      setEnableAnimations: (enable: boolean) => set({ enableAnimations: enable }),
    }),
    {
      name: 'vijay-presentation-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentSlide: state.currentSlide,
        autoPlay: state.autoPlay,
        autoPlayInterval: state.autoPlayInterval,
        showProgress: state.showProgress,
        showSlideNumber: state.showSlideNumber,
        enableAnimations: state.enableAnimations,
      }),
    }
  )
);
