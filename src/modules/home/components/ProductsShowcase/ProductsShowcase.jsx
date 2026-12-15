import { Button } from '../../../../components/common/Button/Button';
import { Section, SiteLink } from '../../../../components/shared/PageKit/PageKit';
import { PRODUCTS } from '../../../products/data/productsData';

/** Homepage "Products showcase" (dev document, recommended order #4). */
export function ProductsShowcase() {
  return (
    <div id="products">
      <Section eyebrow="Products" title="Products we build and own" lead="We run what we build, so you get engineers who know products from the inside.">
        <div className="tanvox-pg-grid tanvox-pg-grid-4">
          {PRODUCTS.map((p) => (
            <SiteLink key={p.slug} to={`/products/${p.slug}`} className="tanvox-pg-card">
              {p.status && <span className="tanvox-pg-badge">{p.status}</span>}
              <h3>{p.name}</h3>
              <p>{p.line}</p>
              <span className="tanvox-pg-card-link">Learn more →</span>
            </SiteLink>
          ))}
        </div>
        <div className="tanvox-pg-actions">
          <Button to="/products" variant="ghost">
            See all products
          </Button>
        </div>
      </Section>
    </div>
  );
}
