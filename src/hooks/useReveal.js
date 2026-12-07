import { useState, useCallback, useEffect } from 'react';

export function useReveal({ threshold = 0.15, once = true } = {}) {
  const [node, setNode] = useState(null);

  const ref = useCallback((el) => {
    if (el) setNode(el);
  }, []);

  useEffect(() => {
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('revealed');
          if (once) observer.unobserve(node);
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [node, threshold, once]);

  return ref;
}

