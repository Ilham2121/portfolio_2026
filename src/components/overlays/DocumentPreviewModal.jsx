import { useEffect, useRef } from 'react';
import { XIcon, ExternalLink } from '../icons/Icons';

export default function DocumentPreviewModal({ doc, onClose }) {
  const isOpen = Boolean(doc?.image);
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prevFocusRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      prevFocusRef.current = document.activeElement;
      const focusTimer = setTimeout(() => closeBtnRef.current?.focus(), 60);

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          onClose();
          return;
        }
        if (e.key === 'Tab' && panelRef.current) {
          const focusables = panelRef.current.querySelectorAll(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          );
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        clearTimeout(focusTimer);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }

    if (prevFocusRef.current && typeof prevFocusRef.current.focus === 'function') {
      prevFocusRef.current.focus();
      prevFocusRef.current = null;
    }
    return undefined;
  }, [isOpen, onClose]);

  return (
    <div
      className={`doc-preview-backdrop ${isOpen ? 'open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={doc?.title ? `Document preview: ${doc.title}` : 'Document preview'}
      aria-hidden={!isOpen}
      inert={!isOpen}
      onClick={onClose}
    >
      <div className="doc-preview-panel" ref={panelRef} onClick={(e) => e.stopPropagation()}>
        <div className="doc-preview-header">
          <div className="doc-preview-meta">
            {doc?.badge && <span className="doc-preview-badge">{doc.badge}</span>}
            {doc?.title && <h3 className="doc-preview-title">{doc.title}</h3>}
            {doc?.subtitle && <p className="doc-preview-sub">{doc.subtitle}</p>}
          </div>

          <div className="doc-preview-header-actions">
            {doc?.image && (
              <a
                href={doc.image}
                target="_blank"
                rel="noopener noreferrer"
                className="doc-preview-open-btn"
              >
                <ExternalLink size=".875rem" />
                <span>Open Full</span>
              </a>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              className="doc-preview-close"
              onClick={onClose}
              aria-label="Close document preview"
            >
              <XIcon size="1rem" />
            </button>
          </div>
        </div>

        <div className="doc-preview-body">
          {doc?.image && (
            <img
              src={doc.image}
              alt={doc.title || 'Supporting document'}
              className="doc-preview-img"
            />
          )}
        </div>
      </div>
    </div>
  );
}
