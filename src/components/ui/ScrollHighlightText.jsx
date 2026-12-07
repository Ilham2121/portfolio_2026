import { useEffect, useRef, useState, useMemo } from 'react';

/**
 * ScrollHighlightText
 * Animates text words progressively from muted to fully illuminated
 * based on scroll position as the container passes through the viewport.
 * Supports multi-paragraph text and clean justification.
 */
export default function ScrollHighlightText({
  text = '',
  className = '',
  as: Component = 'div',
  startOffset = 0.82, // Element starts highlighting when its top enters 82% of viewport
  endOffset = 0.35,   // Element finishes highlighting when its bottom reaches 35% of viewport
}) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  // Group text into structured paragraphs with contiguous global word indices
  const { paragraphs, totalWords } = useMemo(() => {
    if (!text) return { paragraphs: [], totalWords: 0 };

    // Split text by newlines into distinct paragraphs
    const rawParagraphs = text
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    // Fallback if only single newlines were used
    const cleanedParagraphs =
      rawParagraphs.length > 0
        ? rawParagraphs
        : text.split(/\n+/).map((p) => p.trim()).filter(Boolean);

    let globalIdx = 0;
    const pList = cleanedParagraphs.map((pText) => {
      const wordsInP = pText
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({
          word,
          globalIndex: globalIdx++,
        }));
      return wordsInP;
    });

    return { paragraphs: pList, totalWords: globalIdx };
  }, [text]);

  useEffect(() => {
    // Respect reduced motion accessibility
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }

    let ticking = false;

    function handleScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!containerRef.current) {
            ticking = false;
            return;
          }

          const rect = containerRef.current.getBoundingClientRect();
          const vh = window.innerHeight || document.documentElement.clientHeight;

          // Start point: when the top of the container enters 82% of the viewport
          const startPoint = vh * startOffset;
          // Total distance: container height + buffer to finish when bottom passes 35% of viewport
          const totalDistance = Math.max(rect.height + (startPoint - vh * endOffset), 150);
          const scrolled = startPoint - rect.top;

          const raw = scrolled / totalDistance;
          const clamped = Math.min(Math.max(raw, 0), 1);

          setProgress(clamped);
          ticking = false;
        });
        ticking = true;
      }
    }

    // Run initially whenever text or component mounts/updates
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [text, startOffset, endOffset]);

  const isMultiParagraph = paragraphs.length > 1;

  return (
    <Component
      ref={containerRef}
      className={`scroll-highlight-text ${isMultiParagraph ? 'is-multiline' : 'is-short'} ${className}`}
    >
      {paragraphs.map((pWords, pIdx) => (
        <p key={pIdx} className="scroll-highlight-paragraph">
          {pWords.map(({ word, globalIndex }) => {
            if (totalWords === 0) return null;

            // Compute each individual word's progress slice [0..1]
            const step = 1 / totalWords;
            const wordStart = (globalIndex / totalWords) * 0.94;
            const wordEnd = Math.min(wordStart + step * 2.2, 1);

            let wordProgress = 0;
            if (progress >= wordEnd) {
              wordProgress = 1;
            } else if (progress <= wordStart) {
              wordProgress = 0;
            } else {
              wordProgress = (progress - wordStart) / (wordEnd - wordStart);
            }

            // Word transitions from soft muted (opacity 0.22) to full foreground (opacity 1.0)
            const opacity = 0.22 + 0.78 * wordProgress;
            const blur = (1 - wordProgress) * 0.35;

            return (
              <span
                key={globalIndex}
                className={`scroll-highlight-word ${wordProgress >= 0.7 ? 'active' : 'dimmed'}`}
                style={{
                  opacity,
                  filter: blur > 0.04 ? `blur(${blur}px)` : 'none',
                }}
              >
                {word}{' '}
              </span>
            );
          })}
        </p>
      ))}
    </Component>
  );
}
