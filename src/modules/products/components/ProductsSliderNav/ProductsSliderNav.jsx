import './ProductsSliderNav.css';

const pad = (n) => String(n).padStart(2, '0');

/** Dots, counter and scroll hint for the products slider. Hidden unless the stage is animated. */
export function ProductsSliderNav({ products, active, onSelect }) {
  const isLast = active === products.length - 1;

  return (
    <div className="tanvox-products-slider-nav">
      <ul className="tanvox-products-slider-nav-dots">
        {products.map((p, i) => (
          <li key={p.slug}>
            <button
              type="button"
              className="tanvox-products-slider-nav-dot"
              aria-label={`Show ${p.name}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => onSelect(i)}
            />
          </li>
        ))}
      </ul>

      <p className="tanvox-products-slider-nav-count" aria-hidden="true">
        <strong>{pad(active + 1)}</strong> / {pad(products.length)}
      </p>

      <p className="tanvox-products-slider-nav-hint" aria-hidden="true">
        {isLast ? 'Scroll to continue' : 'Scroll'}
        <span className="tanvox-products-slider-nav-line" />
      </p>
    </div>
  );
}
