import { SiteLink } from '../../../../components/shared/PageKit/PageKit';
import './ProductSlide.css';

export function ProductSlide({ product }) {
  const { slug, name, image, line, site, status } = product;

  return (
    <article className="tanvox-products-product-slide">
      <div className="tanvox-products-product-slide-image-wrap">
        <img
          className="tanvox-products-product-slide-image"
          src={image}
          alt={`${name} product preview`}
          loading="lazy"
        />
      </div>
      <div className="tanvox-products-product-slide-content">
        {status && <p className="tanvox-products-product-slide-status">Product {status}</p>}
        <h3 className="tanvox-products-product-slide-heading">{name}</h3>
        <p className="tanvox-products-product-slide-line">{line}</p>
        {site ? (
          <a
            className="tanvox-products-product-slide-btn"
            href={site.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit site <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <SiteLink to={`/products/${slug}`} className="tanvox-products-product-slide-btn">
            Visit site <span aria-hidden="true">↗</span>
          </SiteLink>
        )}
      </div>
    </article>
  );
}
