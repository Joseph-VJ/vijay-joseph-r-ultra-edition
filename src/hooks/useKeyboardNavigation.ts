import { useEffect, useCallback } from 'react';
import { usePresentationStore } from '@/store';
import { KEYBOARD_SHORTCUTS } from '@/constants/slides';

export function useKeyboardNavigation() {
  const {
    nextSlide,
    prevSlide,
    firstSlide,
    lastSlide,
    toggleFullscreen,
    setMenuOpen,
    setHelpOpen,
    setExportModalOpen,
    isMenuOpen,
  } = usePresentationStore();

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // Don't handle if user is typing in an input
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const key = event.key;

      // Next slide
      if (KEYBOARD_SHORTCUTS.NEXT.includes(key)) {
        event.preventDefault();
        nextSlide();
        return;
      }

      // Previous slide
      if (KEYBOARD_SHORTCUTS.PREV.includes(key)) {
        event.preventDefault();
        prevSlide();
        return;
      }

      // First slide
      if (KEYBOARD_SHORTCUTS.FIRST.includes(key)) {
        event.preventDefault();
        firstSlide();
        return;
      }

      // Last slide
      if (KEYBOARD_SHORTCUTS.LAST.includes(key)) {
        event.preventDefault();
        lastSlide();
        return;
      }

      // Toggle fullscreen
      if (KEYBOARD_SHORTCUTS.FULLSCREEN.includes(key)) {
        event.preventDefault();
        toggleFullscreen();
        return;
      }

      // Toggle menu
      if (KEYBOARD_SHORTCUTS.MENU.includes(key)) {
        event.preventDefault();
        setMenuOpen(!isMenuOpen);
        return;
      }

      // Export
      if (KEYBOARD_SHORTCUTS.EXPORT.includes(key)) {
        event.preventDefault();
        setExportModalOpen(true);
        return;
      }

      // Help
      if (KEYBOARD_SHORTCUTS.HELP.includes(key)) {
        event.preventDefault();
        setHelpOpen(true);
        return;
      }

      // Number keys for quick slide access (1-9 = slides 1-9, 0 = slide 10)
      if (/^[0-9]$/.test(key) && !event.ctrlKey && !event.metaKey) {
        const slideNumber = key === '0' ? 10 : parseInt(key, 10);
        usePresentationStore.getState().goToSlide(slideNumber);
        return;
      }
    },
    [nextSlide, prevSlide, firstSlide, lastSlide, toggleFullscreen, setMenuOpen, setHelpOpen, setExportModalOpen, isMenuOpen]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
