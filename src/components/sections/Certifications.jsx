import { Award, ArrowUpRight, CheckCircle, EyeIcon } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { CERTIFICATIONS } from '../../data/content';
import { normalizeUrl, resolveText } from '../../utils/url';
import Eyebrow from '../ui/Eyebrow';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';
import CardCarousel from '../ui/CardCarousel';

export default function Certifications({ onPreviewDoc }) {
  const { data: certData } = usePortfolioData('certifications', null);

  const eyebrow = resolveText(certData?.meta?.eyebrow, CERTIFICATIONS.eyebrow);
  const heading = resolveText(certData?.meta?.heading, CERTIFICATIONS.heading);
  const subheading = resolveText(certData?.meta?.subheading, CERTIFICATIONS.subheading);
  const items = certData?.items || CERTIFICATIONS.items;

  if (!items || items.length === 0) return null;

  return (
    <section className="certifications-section" id="certifications">
      <div className="shell certifications-inner">
        {(eyebrow || heading || subheading) && (
          <div className="section-head-center">
            {eyebrow && (
              <RevealWrapper>
                <Eyebrow bordered>{eyebrow}</Eyebrow>
              </RevealWrapper>
            )}
            {heading && (
              <LineReveal
                lines={[heading]}
                delay={120}
                className="section-title-h2"
              />
            )}
            {subheading && (
              <RevealWrapper delay={200} y={10}>
                <p className="section-subhead">{subheading}</p>
              </RevealWrapper>
            )}
          </div>
        )}

        <RevealWrapper delay={160} y={24}>
          <CardCarousel
            items={items}
            variant="cards"
            ariaLabel="Licenses and Certifications"
            itemLabel="certification"
            loop
            renderItem={(cert) => {
              const title = resolveText(cert.title);
              const issuer = resolveText(cert.issuer);
              const badge = resolveText(cert.badge);
              const credentialId = resolveText(cert.credentialId);
              const verifyHref = normalizeUrl(cert.link);
              const hasImage = Boolean(cert.image);
              const hasActions = Boolean(verifyHref || hasImage);

              return (
                <article className="cert-card">
                  <div className="cert-card-top">
                    <div className="cert-issuer-wrap">
                      <div className="cert-icon-badge">
                        {hasImage ? (
                          <img
                            src={cert.image}
                            alt={issuer || title}
                            className="cert-badge-img"
                            loading="lazy"
                            decoding="async"
                            draggable="false"
                          />
                        ) : (
                          <Award size="1.25rem" />
                        )}
                      </div>
                      <div>
                        <span className="cert-issuer">{issuer}</span>
                        <span className="cert-year">{resolveText(cert.year)}</span>
                      </div>
                    </div>
                    {badge && <span className="cert-badge-pill">{badge}</span>}
                  </div>

                  <h3 className="cert-title">{title}</h3>

                  {credentialId && (
                    <div className="cert-id-row">
                      <CheckCircle size=".75rem" />
                      <span>ID: {credentialId}</span>
                    </div>
                  )}

                  {(cert.skills || []).length > 0 && (
                    <div className="cert-skills">
                      {cert.skills.map((s) => (
                        <span key={s} className="tag-chip-light">{resolveText(s)}</span>
                      ))}
                    </div>
                  )}

                  {hasActions && (
                    <div className="cert-card-bottom">
                      {hasImage && (
                        <button
                          type="button"
                          className="cert-link"
                          onClick={() => onPreviewDoc?.({
                            image: cert.image,
                            title,
                            subtitle: [issuer, resolveText(cert.year)].filter(Boolean).join(' • '),
                            badge,
                          })}
                        >
                          <EyeIcon size=".95rem" />
                          <span>Preview Certificate</span>
                        </button>
                      )}
                      {verifyHref && (
                        <a
                          href={verifyHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cert-link"
                        >
                          <span>Verify Credential</span>
                          <ArrowUpRight size=".875rem" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            }}
          />
        </RevealWrapper>
      </div>
    </section>
  );
}
