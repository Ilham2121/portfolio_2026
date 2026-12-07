import { LogoMark } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { SITE, FOOTER } from '../../data/content';
import PillButton from '../ui/PillButton';
import LineReveal from '../ui/LineReveal';
import '../../styles/overlays.css';

export default function Footer({ onOpenModal }) {
  const { data: footerData } = usePortfolioData('footer', FOOTER);
  const footer = {
    ...FOOTER,
    ...footerData,
    columns: { ...FOOTER.columns, ...(footerData?.columns || {}) },
  };

  const ctaLines = footer.cta === FOOTER.cta
    ? ['Have a project', "in mind? Let's", 'get to work.']
    : (footer.cta ? (footer.cta.includes('\n') ? footer.cta.split('\n') : [footer.cta]) : ['Have a project', "in mind? Let's", 'get to work.']);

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
            Start a project
          </PillButton>
        </div>

        <div className="footer-columns">
          <div>
            <div className="footer-brand-name">
              <LogoMark size="1.25rem" />
              {SITE.shortName}
            </div>
            <p className="footer-tagline">{footerData.tagline}</p>
          </div>

          <div>
            <div className="footer-col-title">Navigation</div>
            <div className="footer-links">
              {footerData.columns?.navigation?.map((link) => (
                <a key={link.label} href={link.href} className="animated-link">{link.label}</a>
              ))}
            </div>
          </div>

          <div>
            <div className="footer-col-title">Expertise</div>
            <div className="footer-links">
              {footerData.columns?.expertise?.map((link) => (
                <a key={link.label} href={link.href} className="animated-link">{link.label}</a>
              ))}
            </div>
          </div>

          <div>
            <div className="footer-col-title">Social</div>
            <div className="footer-links">
              {footerData.columns?.social?.map((link) => (
                <a key={link.label} href={link.href} className="animated-link">{link.label}</a>
              ))}
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
