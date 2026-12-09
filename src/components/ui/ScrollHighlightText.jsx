import { useEffect, useRef, useState, useMemo } from 'react';

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * ScrollHighlightText
 * Animates text words progressively from muted to fully illuminated
 * based on scroll position as the container passes through the viewport.
 */
export default function ScrollHighlightText({
  text = '',
  className = '',
  as: Component = 'div',
  startOffset = 0.82,
  endOffset = 0.35,
}) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(() => (prefersReducedMotion() ? 1 : 0));

  const { paragraphs, totalWords } = useMemo(() => {
    if (!text) return { paragraphs: [], totalWords: 0 };

    const rawParagraphs = text
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const cleanedParagraphs =
      rawParagraphs.length > 0
        ? rawParagraphs
        : text.split(/\n+/).map((p) => p.trim()).filter(Boolean);

    let globalIdx = 0;
    const pList = cleanedParagraphs.map((pText) =>
      pText
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({
          word,
          globalIndex: globalIdx++,
        }))
    );

    return { paragraphs: pList, totalWords: globalIdx };
  }, [text]);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let ticking = false;
    let rafId = 0;

    function handleScroll() {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(() => {
        ticking = false;
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        const startPoint = vh * startOffset;
        const totalDistance = Math.max(rect.height + (startPoint - vh * endOffset), 150);
        const scrolled = startPoint - rect.top;
        const clamped = Math.min(Math.max(scrolled / totalDistance, 0), 1);
        setProgress(clamped);
      });
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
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

            const step = 1 / totalWords;
            const wordStart = (globalIndex / totalWords) * 0.94;
            const wordEnd = Math.min(wordStart + step * 2.2, 1);

            let wordProgress = 0;
            if (progress >= wordEnd) {
              wordProgress = 1;
            } else if (progress > wordStart) {
              wordProgress = (progress - wordStart) / (wordEnd - wordStart);
            }

            const opacity = 0.25 + 0.75 * wordProgress;

            return (
              <span
                key={globalIndex}
                className={`scroll-highlight-word ${wordProgress >= 0.7 ? 'active' : 'dimmed'}`}
                style={{ opacity }}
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
