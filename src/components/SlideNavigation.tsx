import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Home, List } from "lucide-react";

interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
  onGoToSlide: (index: number) => void;
  onGoHome: () => void;
  slideTitle?: string;
}

export function SlideNavigation({
  currentSlide,
  totalSlides,
  onPrevious,
  onNext,
  onGoToSlide,
  onGoHome,
  slideTitle,
}: SlideNavigationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-0 left-0 right-0 bg-[var(--color-bg-secondary)]/95 backdrop-blur-sm border-t border-[var(--color-border)] px-6 py-3 z-50"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Left side - Home and slide info */}
        <div className="flex items-center gap-4">
          <button
            onClick={onGoHome}
            className="p-2 rounded-lg hover:bg-[var(--color-bg-tertiary)] transition-colors text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            title="Go to home"
          >
            <Home size={20} />
          </button>

          <div className="text-sm">
            <span className="text-[var(--color-accent-orange)] font-bold">
              {currentSlide + 1}
            </span>
            <span className="text-[var(--color-text-secondary)]">
              {" "}
              / {totalSlides}
            </span>
          </div>

          {slideTitle && (
            <div className="text-sm text-[var(--color-text-secondary)] hidden md:block">
              {slideTitle}
            </div>
          )}
        </div>

        {/* Center - Progress bar */}
        <div className="flex-1 max-w-md mx-8 hidden md:block">
          <div className="h-1 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[var(--color-accent-orange)] to-[var(--color-accent-purple)]"
              initial={{ width: 0 }}
              animate={{
                width: `${((currentSlide + 1) / totalSlides) * 100}%`,
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Right side - Navigation buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onPrevious}
            disabled={currentSlide === 0}
            className="flex items-center gap-1 px-4 py-2 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
          >
            <ChevronLeft size={16} />
            <span className="hidden sm:inline">Previous</span>
          </button>

          <button
            onClick={onNext}
            disabled={currentSlide === totalSlides - 1}
            className="flex items-center gap-1 px-4 py-2 rounded-lg bg-[var(--color-accent-orange)] hover:bg-[var(--color-accent-orange)]/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm text-white font-medium"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Slide dots for quick navigation */}
      <div className="flex justify-center gap-1 mt-2">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => onGoToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide
                ? "bg-[var(--color-accent-orange)] w-4"
                : "bg-[var(--color-border)] hover:bg-[var(--color-text-secondary)]"
            }`}
            title={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </motion.div>
  );
}

interface TableOfContentsProps {
  slides: { title: string; section?: string }[];
  currentSlide: number;
  onSelectSlide: (index: number) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function TableOfContents({
  slides,
  currentSlide,
  onSelectSlide,
  isOpen,
  onClose,
}: TableOfContentsProps) {
  if (!isOpen) return null;

  // Group slides by section
  const sections: {
    name: string;
    slides: { title: string; index: number }[];
  }[] = [];
  let currentSection = "";

  slides.forEach((slide, index) => {
    const sectionName = slide.section || "Introduction";
    if (sectionName !== currentSection) {
      currentSection = sectionName;
      sections.push({ name: sectionName, slides: [] });
    }
    sections[sections.length - 1].slides.push({ title: slide.title, index });
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-[var(--color-bg-secondary)] rounded-xl border border-[var(--color-border)] max-w-2xl w-full max-h-[80vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[var(--color-border)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <List size={20} className="text-[var(--color-accent-orange)]" />
            <h2 className="text-lg font-bold">Table of Contents</h2>
          </div>
          <button
            onClick={onClose}
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          >
            ✕
          </button>
        </div>

        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-4">
              <h3 className="text-sm font-bold text-[var(--color-accent-purple)] uppercase tracking-wide mb-2">
                {section.name}
              </h3>
              <div className="space-y-1">
                {section.slides.map((slide) => (
                  <button
                    key={slide.index}
                    onClick={() => {
                      onSelectSlide(slide.index);
                      onClose();
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                      slide.index === currentSlide
                        ? "bg-[var(--color-accent-orange)]/20 text-[var(--color-accent-orange)]"
                        : "hover:bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)]"
                    }`}
                  >
                    <span className="mr-2 text-xs opacity-50">
                      {slide.index + 1}.
                    </span>
                    {slide.title}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
