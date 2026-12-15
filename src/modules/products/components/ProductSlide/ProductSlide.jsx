import { SiteLink } from '../../../../components/shared/PageKit/PageKit';
import './ProductSlide.css';

const CARD_META = {
  rennto: {
    badge: 'Rental & PG Platform',
    highlights: ['Multi-tenant isolation', 'Owners · Tenants · Staff'],
    surface: 'light',
  },
  txpathwing: {
    badge: 'LMS & LXP Ecosystem',
    highlights: ['Structured learning paths', 'Internships & certificates'],
    surface: 'light',
  },
  uniflue: {
    badge: 'Creator Marketing',
    highlights: ['Brand discovery', 'Campaigns & reporting'],
    surface: 'dark',
  },
};

export function ProductSlide({ product, index, featured = false }) {
  const { slug, name, image, line, site, status, features = [] } = product;
  const meta = CARD_META[slug] || { badge: 'Platform', highlights: [], surface: 'dark' };

  return (
    <article
      id={`product-${slug}`}
      data-product={slug}
      className={`tanvox-products-bento-card${featured ? ' is-featured' : ''}`}
    >
      <div className="tanvox-products-bento-copy">
        <div className="tanvox-products-bento-meta">
          <span className="tanvox-products-bento-index">
            Product {String(index + 1).padStart(2, '0')}
          </span>
          {status ? (
            <span className="tanvox-pg-badge">{status}</span>
          ) : (
            <span className="tanvox-products-bento-tag">{meta.badge}</span>
          )}
        </div>

        <h3 className="tanvox-products-bento-title">{name}</h3>
        <p className="tanvox-products-bento-line">{line}</p>

        {features.length > 0 && (
          <ul className="tanvox-products-bento-features">
            {features.slice(0, 4).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}

        <div className="tanvox-products-bento-actions">
          {site ? (
            <a
              className="tanvox-products-bento-btn"
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit site <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <SiteLink to={`/products/${slug}`} className="tanvox-products-bento-btn">
              Explore {name} <span aria-hidden="true">↗</span>
            </SiteLink>
          )}

          {site && (
            <SiteLink to={`/products/${slug}`} className="tanvox-products-bento-link">
              View details <span aria-hidden="true">→</span>
            </SiteLink>
          )}
        </div>
      </div>

      <div className="tanvox-products-bento-visual">
        <div className={`tanvox-products-bento-frame is-${meta.surface}`}>
          <img
            src={image}
            alt={`${name} product preview`}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>

        {meta.highlights.length > 0 && (
          <div className="tanvox-products-bento-float" aria-hidden="true">
            <span className="tanvox-products-bento-float-dot" />
            <div>
              <strong>{meta.highlights[0]}</strong>
              <small>{meta.highlights[1]}</small>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
