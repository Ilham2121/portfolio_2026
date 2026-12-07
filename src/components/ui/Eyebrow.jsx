export default function Eyebrow({ children, tone = 'dark', className = '', bordered = false }) {
  const cls = [
    'eyebrow',
    tone === 'light' ? 'light' : '',
    className,
  ].filter(Boolean).join(' ');

  const style = bordered
    ? { border: '1px solid var(--line)', borderRadius: 'var(--radius-pill)', padding: '.375rem 1rem' }
    : {};

  return (
    <span className={cls} style={style}>
      <span className="dot" />
      {children}
    </span>
  );
}
