import { useReveal } from '../../hooks/useReveal';

export default function WordReveal({ text, mutedText = '', stagger = 35, className = '' }) {
  const ref = useReveal({ threshold: 0.15 });

  const words = text.trim().split(/\s+/);
  const mutedWords = mutedText ? mutedText.trim().split(/\s+/) : [];

  return (
    <h2 ref={ref} className={`word-reveal ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="word" style={{ transitionDelay: `${i * stagger}ms` }}>
          {w}{' '}
        </span>
      ))}
      {mutedWords.map((w, i) => (
        <span
          key={`m-${i}`}
          className="word"
          style={{
            transitionDelay: `${(words.length + i) * stagger}ms`,
            color: 'var(--muted)',
          }}
        >
          {w}{' '}
        </span>
      ))}
    </h2>
  );
}
