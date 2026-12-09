import { useMemo } from 'react';
import { LogoMark } from '../icons/Icons';
import { usePortfolioData, useSiteVisibility } from '../../hooks/usePortfolioData';
import { useLenis } from '../../hooks/useLenis';
import { SITE, FOOTER } from '../../data/content';
import { normalizeUrl, isExternalUrl, resolveText } from '../../utils/url';
import PillButton from '../ui/PillButton';
import LineReveal from '../ui/LineReveal';
import '../../styles/overlays.css';

const HASH_TO_SECTION_KEY = {
  '#certifications': 'certifications',
  '#activities': 'activities',
  '#writing': 'writing',
};

export default function Footer({ onOpenModal }) {
  const { data: footerData } = usePortfolioData('footer', FOOTER);
  const visibility = useSiteVisibility();
  const { scrollTo } = useLenis();

  const footer = useMemo(() => ({
    ...FOOTER,
    ...footerData,
    cta: resolveText(footerData?.cta, FOOTER.cta),
    tagline: resolveText(footerData?.tagline, FOOTER.tagline),
    columns: { ...FOOTER.columns, ...(footerData?.columns || {}) },
  }), [footerData]);

  const navLinks = useMemo(() => (
    (footer.columns?.navigation || [])
      .map((link) => ({ ...link, href: normalizeUrl(link.href) }))
      .filter((link) => {
        if (!link.href) return false;
        const optionalKey = link.optionalKey || HASH_TO_SECTION_KEY[link.href];
        return !optionalKey || visibility[optionalKey];
      })
  ), [footer.columns?.navigation, visibility]);

  const expertiseLinks = useMemo(() => (
    (footer.columns?.expertise || [])
      .map((link) => ({ ...link, href: normalizeUrl(link.href) }))
      .filter((link) => Boolean(link.href))
  ), [footer.columns?.expertise]);

  const socialLinks = useMemo(() => (
    (footer.columns?.social || [])
      .map((link) => ({ ...link, href: normalizeUrl(link.href) }))
      .filter((link) => Boolean(link.href))
  ), [footer.columns?.social]);

  const ctaLines = footer.cta === FOOTER.cta
    ? ['Open to roles in', 'AI, Data & Dev.', "Let's connect."]
    : (footer.cta ? (footer.cta.includes('\n') ? footer.cta.split('\n') : [footer.cta]) : ['Open to roles in', 'AI, Data & Dev.', "Let's connect."]);

  function handleLinkClick(e, href) {
    if (href.startsWith('#')) {
      e.preventDefault();
      scrollTo(href.slice(1));
    }
  }

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-cta">
          <LineReveal
            lines={ctaLines}
            lineStagger={100}
            className="footer-cta-h2"
          />
          <PillButton variant="light" arrow="up-right" onClick={onOpenModal}>
            Get in Touch
          </PillButton>
        </div>

        <div className="footer-columns">
          <div>
            <div className="footer-brand-name">
              <LogoMark size="1.25rem" />
              {SITE.shortName}
            </div>
            {footer.tagline && <p className="footer-tagline">{footer.tagline}</p>}
          </div>

          <div>
            <div className="footer-col-title">Navigation</div>
            <div className="footer-links">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="animated-link"
                  onClick={(e) => handleLinkClick(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="footer-col-title">Expertise</div>
            <div className="footer-links">
              {expertiseLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="animated-link"
                  onClick={(e) => handleLinkClick(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {socialLinks.length > 0 && (
            <div>
              <div className="footer-col-title">Social</div>
              <div className="footer-links">
                {socialLinks.map((link) => {
                  const external = isExternalUrl(link.href);
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      className="animated-link"
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      onClick={(e) => handleLinkClick(e, link.href)}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
