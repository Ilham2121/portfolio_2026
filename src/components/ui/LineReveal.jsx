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
  const revealRef = useReveal({ threshold: 0.12 });
  const isRevealed = gated ? ready : false;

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
