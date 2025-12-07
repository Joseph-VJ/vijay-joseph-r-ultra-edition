import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePresentationStore } from '@/store';
import { X, FileDown, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

type ExportFormat = 'pdf' | 'png' | 'jpg';
type ExportQuality = 'low' | 'medium' | 'high';

interface ExportSettings {
  format: ExportFormat;
  quality: ExportQuality;
  includeAllSlides: boolean;
  slideRange: { start: number; end: number };
}

export function ExportModal() {
  const { isExportModalOpen, setExportModalOpen, currentSlide, totalSlides, goToSlide } =
    usePresentationStore();

  const [settings, setSettings] = useState<ExportSettings>({
    format: 'pdf',
    quality: 'high',
    includeAllSlides: true,
    slideRange: { start: 1, end: totalSlides },
  });

  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const qualityMap = {
    low: 1,
    medium: 2,
    high: 3,
  };

  const handleExport = useCallback(async () => {
    setIsExporting(true);
    setExportProgress(0);

    try {
      const startSlide = settings.includeAllSlides ? 1 : settings.slideRange.start;
      const endSlide = settings.includeAllSlides ? totalSlides : settings.slideRange.end;
      const slideCount = endSlide - startSlide + 1;
      const originalSlide = currentSlide;

      if (settings.format === 'pdf') {
        const pdf = new jsPDF({
          orientation: 'landscape',
          unit: 'px',
          format: [1920, 1080],
        });

        for (let i = startSlide; i <= endSlide; i++) {
          goToSlide(i);
          
          // Wait for slide animation and render
          await new Promise((resolve) => setTimeout(resolve, 800));

          const slideElement = document.querySelector('.slide-content') as HTMLElement;
          if (slideElement) {
            const canvas = await html2canvas(slideElement, {
              scale: qualityMap[settings.quality],
              useCORS: true,
              allowTaint: true,
              backgroundColor: '#0a0a0f',
            });

            const imgData = canvas.toDataURL('image/jpeg', 0.95);
            
            if (i > startSlide) {
              pdf.addPage([1920, 1080], 'landscape');
            }
            
            pdf.addImage(imgData, 'JPEG', 0, 0, 1920, 1080);
          }

          setExportProgress(((i - startSlide + 1) / slideCount) * 100);
        }

        pdf.save('Vijay-Joseph-R-Ultra-Edition.pdf');
      } else {
        // Export current slide as image
        const slideElement = document.querySelector('.slide-content') as HTMLElement;
        if (slideElement) {
          const canvas = await html2canvas(slideElement, {
            scale: qualityMap[settings.quality],
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#0a0a0f',
          });

          const link = document.createElement('a');
          link.download = `slide-${currentSlide}.${settings.format}`;
          link.href = canvas.toDataURL(`image/${settings.format}`, 0.95);
          link.click();
        }
      }

      goToSlide(originalSlide);
      setExportModalOpen(false);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
      setExportProgress(0);
    }
  }, [settings, totalSlides, currentSlide, goToSlide, setExportModalOpen]);

  return (
    <AnimatePresence>
      {isExportModalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !isExporting && setExportModalOpen(false)}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="glass-card max-w-md w-full p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display font-bold gradient-text">Export Presentation</h2>
                <button
                  onClick={() => !isExporting && setExportModalOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50"
                  disabled={isExporting}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Settings */}
              <div className="space-y-4">
                {/* Format */}
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Format</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['pdf', 'png', 'jpg'] as ExportFormat[]).map((format) => (
                      <button
                        key={format}
                        onClick={() => setSettings((s) => ({ ...s, format }))}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          settings.format === format
                            ? 'bg-cyber-violet-500 text-white'
                            : 'bg-white/5 text-white/70 hover:bg-white/10'
                        }`}
                        disabled={isExporting}
                      >
                        {format.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quality */}
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Quality</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['low', 'medium', 'high'] as ExportQuality[]).map((quality) => (
                      <button
                        key={quality}
                        onClick={() => setSettings((s) => ({ ...s, quality }))}
                        className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                          settings.quality === quality
                            ? 'bg-cyber-violet-500 text-white'
                            : 'bg-white/5 text-white/70 hover:bg-white/10'
                        }`}
                        disabled={isExporting}
                      >
                        {quality}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Slide range (for PDF) */}
                {settings.format === 'pdf' && (
                  <div>
                    <label className="flex items-center gap-2 mb-2">
                      <input
                        type="checkbox"
                        checked={settings.includeAllSlides}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, includeAllSlides: e.target.checked }))
                        }
                        className="w-4 h-4 rounded bg-white/10 border-white/20"
                        disabled={isExporting}
                      />
                      <span className="text-sm font-medium text-white/70">Export all slides</span>
                    </label>

                    {!settings.includeAllSlides && (
                      <div className="flex items-center gap-2 mt-2">
                        <input
                          type="number"
                          min={1}
                          max={totalSlides}
                          value={settings.slideRange.start}
                          onChange={(e) =>
                            setSettings((s) => ({
                              ...s,
                              slideRange: { ...s.slideRange, start: parseInt(e.target.value) },
                            }))
                          }
                          className="w-20 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm"
                          disabled={isExporting}
                        />
                        <span className="text-white/40">to</span>
                        <input
                          type="number"
                          min={1}
                          max={totalSlides}
                          value={settings.slideRange.end}
                          onChange={(e) =>
                            setSettings((s) => ({
                              ...s,
                              slideRange: { ...s.slideRange, end: parseInt(e.target.value) },
                            }))
                          }
                          className="w-20 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm"
                          disabled={isExporting}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Progress */}
              {isExporting && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-white/70">Exporting...</span>
                    <span className="text-cyber-violet-400">{Math.round(exportProgress)}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-cyber-violet-500 to-neon-pink-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${exportProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Export button */}
              <button
                onClick={handleExport}
                disabled={isExporting}
                className="w-full mt-6 px-6 py-3 rounded-lg bg-gradient-to-r from-cyber-violet-500 to-neon-pink-500 font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isExporting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Exporting...
                  </>
                ) : (
                  <>
                    <FileDown className="w-5 h-5" />
                    Export {settings.format.toUpperCase()}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
