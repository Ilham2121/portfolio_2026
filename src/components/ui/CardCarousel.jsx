import { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from '../icons/Icons';

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function CardCarousel({
  items = [],
  renderItem,
  variant = 'panoramic', // 'panoramic' | 'cards'
  ariaLabel = 'Showcase carousel',
  itemLabel = 'item',
  loop = true,
  onActiveChange,
  className = '',
}) {
  const count = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasOverflow, setHasOverflow] = useState(count > 1);
  const [isDragging, setIsDragging] = useState(false);
  const [scrollRequest, setScrollRequest] = useState(null);

  const trackRef = useRef(null);
  const activeIndexRef = useRef(0);
  const onActiveChangeRef = useRef(onActiveChange);
  const dragStateRef = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const suppressClickRef = useRef(false);

  useEffect(() => {
    onActiveChangeRef.current = onActiveChange;
  }, [onActiveChange]);

  const updateSlideMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track || count === 0) return;

    const overflow = track.scrollWidth > track.clientWidth + 6;
    setHasOverflow(overflow);

    const slides = track.children;
    const trackRect = track.getBoundingClientRect();
    const reduced = prefersReducedMotion();
    const isPanoramic = variant === 'panoramic';
    const anchor = isPanoramic
      ? trackRect.left + trackRect.width / 2
      : trackRect.left + (parseFloat(getComputedStyle(track).paddingLeft) || 0);

    let closestIdx = 0;
    let minDistance = Infinity;

    for (let i = 0; i < slides.length; i++) {
      const el = slides[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const slideAnchor = isPanoramic ? rect.left + rect.width / 2 : rect.left;
      const dist = slideAnchor - anchor;
      const absDist = Math.abs(dist);

      if (absDist < minDistance) {
        minDistance = absDist;
        closestIdx = i;
      }

      if (isPanoramic && !reduced && rect.width > 0) {
        const normalized = Math.max(-1, Math.min(1, dist / rect.width));
        el.style.setProperty('--slide-offset', normalized.toFixed(3));
      } else {
        el.style.setProperty('--slide-offset', '0');
      }
    }

    if (closestIdx !== activeIndexRef.current) {
      activeIndexRef.current = closestIdx;
      setActiveIndex(closestIdx);
      onActiveChangeRef.current?.(closestIdx);
    }
  }, [count, variant]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let rafId = 0;
    function onScroll() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateSlideMetrics);
    }

    updateSlideMetrics();
    track.addEventListener('scroll', onScroll, { passive: true });

    const ro = new ResizeObserver(() => {
      updateSlideMetrics();
    });
    ro.observe(track);

    return () => {
      track.removeEventListener('scroll', onScroll);
      ro.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [updateSlideMetrics]);

  const requestScrollTo = useCallback((rawIndex) => {
    if (count === 0) return;
    const targetIndex = loop
      ? ((rawIndex % count) + count) % count
      : Math.max(0, Math.min(count - 1, rawIndex));

    setScrollRequest((prev) => ({
      index: targetIndex,
      seq: (prev?.seq || 0) + 1,
    }));
  }, [count, loop]);

  useEffect(() => {
    if (!scrollRequest) return;
    const track = trackRef.current;
    if (!track || count === 0) return;

    const targetIndex = scrollRequest.index;
    const slideEl = track.children[targetIndex];
    if (!slideEl) return;

    let targetLeft = 0;
    if (variant === 'panoramic') {
      targetLeft = slideEl.offsetLeft - (track.clientWidth - slideEl.offsetWidth) / 2;
    } else {
      const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      targetLeft = slideEl.offsetLeft - padLeft;
    }

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const clampedLeft = Math.max(0, Math.min(maxScroll, targetLeft));

    track.scrollTo({
      left: clampedLeft,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });

    if (targetIndex !== activeIndexRef.current) {
      activeIndexRef.current = targetIndex;
      setActiveIndex(targetIndex);
      onActiveChangeRef.current?.(targetIndex);
    }
  }, [scrollRequest, count, variant]);

  function goPrev() {
    requestScrollTo(activeIndexRef.current - 1);
  }

  function goNext() {
    requestScrollTo(activeIndexRef.current + 1);
  }

  function handleKeyDown(e) {
    if (e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'Home') {
      e.preventDefault();
      requestScrollTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      requestScrollTo(count - 1);
    }
  }

  function handlePointerDown(e) {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !hasOverflow) return;
    if (e.target.closest('a, button, .portfolio-details-overlay.is-open')) return;

    const track = trackRef.current;
    if (!track) return;

    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    };
  }

  function handlePointerMove(e) {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    const dx = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(dx) > 8) {
      drag.moved = true;
      setIsDragging(true);
    }

    if (drag.moved && trackRef.current) {
      trackRef.current.scrollLeft = drag.startScrollLeft - dx;
    }
  }

  function endDrag() {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    const wasMoved = drag.moved;
    drag.active = false;
    drag.moved = false;
    setIsDragging(false);

    if (wasMoved) {
      suppressClickRef.current = true;
      setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
    }
  }

  function handleClickCapture(e) {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  }

  if (count === 0) return null;

  const isSingle = count === 1;
  const showControls = !isSingle && (variant === 'panoramic' || hasOverflow);
  const clampedActive = Math.min(activeIndex, count - 1);

  return (
    <div
      className={`carousel-root carousel-${variant} ${isSingle ? 'is-single' : ''} ${hasOverflow ? 'has-overflow' : ''} ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
    >
      <div className="carousel-viewport">
        <div
          ref={trackRef}
          className={`carousel-track ${isDragging ? 'is-dragging' : ''}`}
          tabIndex={0}
          aria-label={`${ariaLabel} track`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={handleClickCapture}
        >
          {items.map((item, idx) => {
            const isActive = idx === clampedActive;
            const isNearby = Math.abs(idx - clampedActive) === 1;
            const key = item?.id || `slide-${idx}`;

            return (
              <div
                key={key}
                className={`carousel-slide ${isActive ? 'is-active' : 'is-inactive'} ${isNearby ? 'is-nearby' : ''}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${count}`}
              >
                {renderItem(item, idx, {
                  isActive,
                  isNearby,
                  focusSlide: () => requestScrollTo(idx),
                })}
              </div>
            );
          })}
        </div>
      </div>

      {showControls && (
        <div className="carousel-controls shell">
          <div className="carousel-counter" aria-live="polite" aria-atomic="true">
            <span className="carousel-counter-current">
              {String(clampedActive + 1).padStart(2, '0')}
            </span>
            <span className="carousel-counter-sep" aria-hidden="true">/</span>
            <span className="carousel-counter-total">
              {String(count).padStart(2, '0')}
            </span>
          </div>

          <div className="carousel-progress" aria-hidden="true">
            <span
              className="carousel-progress-fill"
              style={{ width: `${((clampedActive + 1) / count) * 100}%` }}
            />
          </div>

          <div className="carousel-dots" role="tablist" aria-label={`Select ${itemLabel}`}>
            {items.map((item, idx) => {
              const selected = idx === clampedActive;
              return (
                <button
                  key={item?.id || `dot-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Go to ${itemLabel} ${idx + 1}`}
                  className={`carousel-dot-btn ${selected ? 'is-active' : ''}`}
                  onClick={() => requestScrollTo(idx)}
                >
                  <span className="carousel-dot-pill" />
                </button>
              );
            })}
          </div>

          <div className="carousel-arrows">
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={goPrev}
              aria-label={`Previous ${itemLabel}`}
            >
              <ChevronLeft size="1.125rem" />
            </button>
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={goNext}
              aria-label={`Next ${itemLabel}`}
            >
              <ChevronRight size="1.125rem" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
