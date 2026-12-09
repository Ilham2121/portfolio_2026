import { useReveal } from '../../hooks/useReveal';

export default function RevealWrapper({
  children,
  delay = 0,
  y = 16,
  scale,
  className = '',
  as: Tag = 'div',
  gated = false,
  ready = true,
}) {
  const revealRef = useReveal({ threshold: 0.12 });
  const isRevealed = gated ? ready : false;

  const initialTransform = scale
    ? `translateY(${y}px) scale(${scale})`
    : `translateY(${y}px)`;

  const revealedTransform = scale
    ? 'translateY(0) scale(1)'
    : 'translateY(0)';

  return (
    <Tag
      ref={!gated ? revealRef : undefined}
      className={`reveal-item ${isRevealed ? 'revealed' : ''} ${className}`}
      style={{
        transform: isRevealed ? revealedTransform : initialTransform,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </Tag>
  );
}
