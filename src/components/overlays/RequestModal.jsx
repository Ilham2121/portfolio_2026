import { useState, useEffect, useRef } from 'react';
import { LogoMark, XIcon } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { FOOTER, MODAL } from '../../data/content';
import PillButton from '../ui/PillButton';

function resolveContactEmail(footerData) {
  if (footerData?.contactEmail && footerData.contactEmail.includes('@')) {
    return footerData.contactEmail.trim();
  }
  const emailSocial = (footerData?.columns?.social || []).find(
    (s) => typeof s?.href === 'string' && s.href.startsWith('mailto:')
  );
  if (emailSocial) {
    return emailSocial.href.replace(/^mailto:/i, '').split('?')[0].trim();
  }
  return FOOTER.contactEmail;
}

export default function RequestModal({ isOpen, onClose }) {
  const { data: footerData } = usePortfolioData('footer', FOOTER);
  const contactEmail = resolveContactEmail(footerData);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [project, setProject] = useState('');
  const [status, setStatus] = useState('form'); // 'form' | 'success'
  const [mailtoHref, setMailtoHref] = useState('');
  const [copied, setCopied] = useState(false);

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
            'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

    const resetTimer = setTimeout(() => {
      setStatus('form');
      setName('');
      setEmail('');
      setProject('');
      setMailtoHref('');
      setCopied(false);
    }, 280);

    if (prevFocusRef.current && typeof prevFocusRef.current.focus === 'function') {
      prevFocusRef.current.focus();
      prevFocusRef.current = null;
    }

    return () => clearTimeout(resetTimer);
  }, [isOpen, onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    const subject = `Opportunity Inquiry from ${name.trim()}`;
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      '',
      'Message:',
      project.trim(),
    ].join('\n');

    const url = `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMailtoHref(url);
    setStatus('success');

    const link = document.createElement('a');
    link.href = url;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  async function handleCopy() {
    const text = [
      `To: ${contactEmail}`,
      `From: ${name.trim()} (${email.trim()})`,
      '',
      project.trim(),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className={`modal-backdrop ${isOpen ? 'open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Get in Touch"
      aria-hidden={!isOpen}
      inert={!isOpen}
      onClick={onClose}
    >
      <div className="modal-panel" ref={panelRef} onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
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
              <input
                type="text"
                className="modal-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your name"
                autoComplete="name"
              />
            </label>
            <label>
              <span className="modal-label">Email</span>
              <input
                type="email"
                className="modal-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="recruiter@company.com"
                autoComplete="email"
              />
            </label>
            <label>
              <span className="modal-label">Role or Message</span>
              <textarea
                className="modal-textarea"
                rows={4}
                value={project}
                onChange={(e) => setProject(e.target.value)}
                required
                placeholder="Share the role, team, or opportunity you'd like to discuss."
              />
            </label>
            <div className="modal-bottom">
              <span className="modal-note">
                To: <a href={`mailto:${contactEmail}`} className="modal-email-link">{contactEmail}</a>
              </span>
              <PillButton variant="dark" arrow="up-right" type="submit">
                {MODAL.submitLabel}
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
          <div className="modal-success-actions">
            {mailtoHref && (
              <a href={mailtoHref} className="modal-action-link">
                Open Email App
              </a>
            )}
            <button type="button" className="modal-copy-btn" onClick={handleCopy}>
              {copied ? 'Copied!' : 'Copy Message'}
            </button>
          </div>
          <PillButton variant="dark" onClick={onClose}>Close</PillButton>
        </div>
      </div>
    </div>
  );
}
