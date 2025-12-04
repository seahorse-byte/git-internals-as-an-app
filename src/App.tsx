import { useState, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { slides } from "./slides";
import { SlideNavigation, TableOfContents } from "./components/SlideNavigation";

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showToc, setShowToc] = useState(false);

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  }, []);

  const goToPrevious = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  const goHome = useCallback(() => {
    setCurrentSlide(0);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        goToNext();
      } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
        e.preventDefault();
        goToPrevious();
      } else if (e.key === "Home") {
        e.preventDefault();
        goHome();
      } else if (e.key === "End") {
        e.preventDefault();
        setCurrentSlide(slides.length - 1);
      } else if (e.key === "t" || e.key === "T") {
        setShowToc((prev) => !prev);
      } else if (e.key === "Escape") {
        setShowToc(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrevious, goHome]);

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <AnimatePresence mode="wait">
        <div key={currentSlide}>{slides[currentSlide].content}</div>
      </AnimatePresence>

      <SlideNavigation
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onPrevious={goToPrevious}
        onNext={goToNext}
        onGoToSlide={goToSlide}
        onGoHome={goHome}
        slideTitle={slides[currentSlide].title}
      />

      <TableOfContents
        slides={slides.map((s) => ({ title: s.title, section: s.section }))}
        currentSlide={currentSlide}
        onSelectSlide={goToSlide}
        isOpen={showToc}
        onClose={() => setShowToc(false)}
      />

      {/* Keyboard shortcuts hint */}
      <div className="fixed top-4 right-4 text-xs text-[var(--color-text-secondary)] opacity-50 hidden md:block">
        Press{" "}
        <kbd className="px-1 py-0.5 bg-[var(--color-bg-tertiary)] rounded">
          T
        </kbd>{" "}
        for Table of Contents
      </div>
    </div>
  );
}

export default App;
