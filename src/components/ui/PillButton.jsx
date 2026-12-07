import { ArrowRight, ArrowUpRight } from '../icons/Icons';

export default function PillButton({
  variant = 'dark',
  arrow,
  children,
  onClick,
  type = 'button',
  className = '',
}) {
  const hasArrow = !!arrow;
  const Icon = arrow === 'up-right' ? ArrowUpRight : ArrowRight;
  const iconClass = arrow === 'up-right' ? 'arrow-up-right' : 'arrow-right';

  return (
    <button
      type={type}
      className={`pill-btn ${variant} ${hasArrow ? 'has-arrow' : ''} ${className}`}
      onClick={onClick}
    >
      <span className="pill-inner">
        {children}
        {hasArrow && (
          <span className="pill-badge">
            <Icon className={iconClass} />
          </span>
        )}
      </span>
    </button>
  );
}
