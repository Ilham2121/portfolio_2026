import { useState, useEffect } from 'react';
import { LogoMark, XIcon } from '../icons/Icons';
import { useLenis } from '../../hooks/useLenis';
import { MODAL } from '../../data/content';
import PillButton from '../ui/PillButton';

export default function RequestModal({ isOpen, onClose }) {
  const [status, setStatus] = useState('form'); // 'form' | 'sending' | 'success'
  const { stopScroll, startScroll } = useLenis();

  useEffect(() => {
    if (isOpen) {
      stopScroll();
      const handler = (e) => { if (e.key === 'Escape') onClose(); };
      document.addEventListener('keydown', handler);
      return () => document.removeEventListener('keydown', handler);
    } else {
      startScroll();
      const timer = setTimeout(() => setStatus('form'), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose, stopScroll, startScroll]);

  function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('success'), 600);
  }

  return (
    <div
      className={`modal-backdrop ${isOpen ? 'open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Start a project"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <XIcon />
        </button>

        <div className={`modal-form-wrap ${status === 'success' ? 'hidden' : ''}`}>
          <div className="modal-heading">
            <div className="modal-heading-row">
              <span className="modal-heading-dot" />
              {MODAL.eyebrow}
            </div>
            <h2>{MODAL.heading}</h2>
          </div>

          <form className="modal-form" onSubmit={handleSubmit}>
            <label>
              <span className="modal-label">Name</span>
              <input type="text" className="modal-input" required placeholder="Your name" />
            </label>
            <label>
              <span className="modal-label">Email</span>
              <input type="email" className="modal-input" required placeholder="you@company.com" />
            </label>
            <label>
              <span className="modal-label">Project</span>
              <textarea className="modal-textarea" rows={4} required placeholder="A few words about your project, timeline, and budget." />
            </label>
            <div className="modal-bottom">
              <span className="modal-note">{MODAL.note}</span>
              <PillButton variant="dark" arrow="up-right" type="submit">
                {status === 'sending' ? MODAL.sendingLabel : MODAL.submitLabel}
              </PillButton>
            </div>
          </form>
        </div>

        <div className={`modal-success ${status === 'success' ? 'visible' : ''}`}>
          <div className="modal-success-badge">
            <LogoMark size="1.5rem" />
          </div>
          <h2>{MODAL.successTitle}</h2>
          <p>{MODAL.successMessage}</p>
          <PillButton variant="dark" onClick={onClose}>Close</PillButton>
        </div>
      </div>
    </div>
  );
}
