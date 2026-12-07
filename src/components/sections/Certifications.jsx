import { Award, ArrowUpRight, CheckCircle } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { CERTIFICATIONS } from '../../data/content';
import Eyebrow from '../ui/Eyebrow';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';

export default function Certifications() {
  const { data: certData } = usePortfolioData('certifications', null);

  const eyebrow = certData?.meta?.eyebrow || CERTIFICATIONS.eyebrow;
  const heading = certData?.meta?.heading || CERTIFICATIONS.heading;
  const subheading = certData?.meta?.subheading || CERTIFICATIONS.subheading;
  const items = certData?.items || CERTIFICATIONS.items;

  return (
    <section className="certifications-section" id="certifications">
      <div className="shell certifications-inner">
        <div className="section-head-center">
          <RevealWrapper>
            <Eyebrow bordered>{eyebrow}</Eyebrow>
          </RevealWrapper>
          <LineReveal
            lines={[heading]}
            delay={120}
            className="section-title-h2"
          />
          <RevealWrapper delay={200} y={10}>
            <p className="section-subhead">{subheading}</p>
          </RevealWrapper>
        </div>

        <div className="cert-grid">
          {items.map((cert, idx) => (
            <RevealWrapper key={cert.id || cert.title} delay={idx * 90} y={28} className="cert-card">
              <div className="cert-card-top">
                <div className="cert-issuer-wrap">
                  <div className="cert-icon-badge">
                    <Award size="1.25rem" />
                  </div>
                  <div>
                    <span className="cert-issuer">{cert.issuer}</span>
                    <span className="cert-year">{cert.year}</span>
                  </div>
                </div>
                <span className="cert-badge-pill">{cert.badge}</span>
              </div>

              <h3 className="cert-title">{cert.title}</h3>

              <div className="cert-id-row">
                <CheckCircle size=".75rem" />
                <span>ID: {cert.credentialId}</span>
              </div>

              <div className="cert-skills">
                {(cert.skills || []).map((s) => (
                  <span key={s} className="tag-chip-light">{s}</span>
                ))}
              </div>

              <div className="cert-card-bottom">
                <a href={cert.link} className="cert-link" onClick={(e) => e.preventDefault()}>
                  <span>Verify Credential</span>
                  <ArrowUpRight size=".875rem" />
                </a>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
