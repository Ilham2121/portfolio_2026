import { useState, useEffect } from 'react';
import { useReveal } from '../../hooks/useReveal';

export default function LineReveal({
  lines = [],
  delay = 0,
  lineStagger = 0,
  className = '',
  as: Tag = 'h2',
  gated = false,
  ready = true,
}) {
  const revealRef = useReveal({ threshold: 0.15 });
  const [isReadyRevealed, setIsReadyRevealed] = useState(false);

  useEffect(() => {
    if (gated && ready) {
      setIsReadyRevealed(true);
    }
  }, [gated, ready]);

  const isRevealed = gated ? isReadyRevealed : false;

  return (
    <Tag
      ref={!gated ? revealRef : undefined}
      className={`line-reveal ${isRevealed ? 'revealed' : ''} ${className}`}
    >
      {(lines || []).map((line, i) => (
        <span className="line-wrap" key={i}>
          <span
            className="line-inner"
            style={{ transitionDelay: `${delay + i * lineStagger}ms` }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

