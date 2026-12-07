import { useEffect, useRef, useState, useMemo, Fragment } from 'react';

const CYBER_GLYPHS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_~*/<>{}[]-+=!#&?';

export default function ScrambleReveal({
  text = '',
  mutedText = '',
  className = '',
  as: Component = 'h2',
  charsPerSecond = 24, // Controlled, comfortable speed
  scrambleTail = 6, // Length of the active scrambling cyber beam
}) {
  const containerRef = useRef(null);
  const animatingRef = useRef(false);
  const animIdRef = useRef(null);
  const [isDone, setIsDone] = useState(false);

  // Group text into discrete words to ensure 100% natural native browser word wrapping & spacing
  const { words, totalChars, fullText } = useMemo(() => {
    const cleanPrimary = text.trim();
    const cleanMuted = mutedText.trim();
    const full = [cleanPrimary, cleanMuted].filter(Boolean).join(' ');

    const primaryWords = cleanPrimary ? cleanPrimary.split(/\s+/) : [];
    const mutedWords = cleanMuted ? cleanMuted.split(/\s+/) : [];

    let globalIdx = 0;
    const wordList = [];

    primaryWords.forEach((word) => {
      const chars = word.split('').map((char) => ({
        char,
        type: 'primary',
        globalIndex: globalIdx++,
      }));
      wordList.push({ word, chars, type: 'primary' });
    });

    mutedWords.forEach((word) => {
      const chars = word.split('').map((char) => ({
        char,
        type: 'muted',
        globalIndex: globalIdx++,
      }));
      wordList.push({ word, chars, type: 'muted' });
    });

    return { words: wordList, totalChars: globalIdx, fullText: full };
  }, [text, mutedText]);

  const startScramble = (overrideSpeed = charsPerSecond) => {
    if (!containerRef.current) return;
    if (animatingRef.current) return;

    // Respect reduced motion accessibility
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const charSpans = containerRef.current.querySelectorAll('.scramble-char');
      charSpans.forEach((span) => {
        span.className = `scramble-char resolved ${span.dataset.type}`;
        span.textContent = span.dataset.char;
      });
      setIsDone(true);
      return;
    }

    animatingRef.current = true;
    setIsDone(false);

    const charSpans = containerRef.current.querySelectorAll('.scramble-char');
    let lastTime = performance.now();
    let progress = 0;

    const frame = (now) => {
      // Delta-time ensures steady speed across 60Hz, 120Hz, and 144Hz displays
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      progress += overrideSpeed * dt;

      let allResolved = true;

      charSpans.forEach((span) => {
        const idx = Number(span.dataset.idx);
        const targetChar = span.dataset.char;
        const type = span.dataset.type;

        if (idx <= progress - scrambleTail) {
          // Decoded and locked into final letter
          if (span.className !== `scramble-char resolved ${type}`) {
            span.className = `scramble-char resolved ${type}`;
            span.textContent = targetChar;
          }
        } else if (idx <= progress) {
          // Actively scrambling through cyber glyphs
          allResolved = false;
          span.className = 'scramble-char scrambling';
          span.textContent = CYBER_GLYPHS[Math.floor(Math.random() * CYBER_GLYPHS.length)];
        } else {
          // Pending wave arrival
          allResolved = false;
          if (span.className !== `scramble-char pending ${type}`) {
            span.className = `scramble-char pending ${type}`;
            span.textContent = targetChar;
          }
        }
      });

      if (progress >= totalChars + scrambleTail && allResolved) {
        animatingRef.current = false;
        setIsDone(true);
        charSpans.forEach((span) => {
          span.className = `scramble-char resolved ${span.dataset.type}`;
          span.textContent = span.dataset.char;
        });
      } else {
        animIdRef.current = requestAnimationFrame(frame);
      }
    };

    animIdRef.current = requestAnimationFrame(frame);
  };

  // Initial reveal when scrolled into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startScramble();
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
    };
  }, [totalChars]);

  // Re-trigger scramble wave upon cursor hover
  const handleMouseEnter = () => {
    if (isDone && !animatingRef.current) {
      startScramble(charsPerSecond);
    }
  };

  return (
    <Component
      ref={containerRef}
      className={`scramble-reveal ${className}`}
      aria-label={fullText}
      onMouseEnter={handleMouseEnter}
      style={{ cursor: isDone ? 'pointer' : 'inherit' }}
    >
      {words.map((w, wIdx) => (
        <Fragment key={wIdx}>
          <span className="scramble-word">
            {w.chars.map((c, cIdx) => (
              <span
                key={cIdx}
                data-char={c.char}
                data-type={c.type}
                data-idx={c.globalIndex}
                className={`scramble-char pending ${c.type}`}
              >
                {c.char}
              </span>
            ))}
          </span>
          {wIdx < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Component>
  );
}
