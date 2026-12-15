import './ProductsSliderNav.css';

/** Scroll hint for the products slider. Hidden unless the stage is animated. */
export function ProductsSliderNav({ isLast }) {
  return (
    <div className="tanvox-products-slider-nav">
      <p className="tanvox-products-slider-nav-hint" aria-hidden="true">
        {isLast ? 'Scroll to continue' : 'Scroll'}
        <span className="tanvox-products-slider-nav-line" />
      </p>
    </div>
  );
}
