import { PRODUCTS } from '../../data/productsData';
import { ProductSlide } from '../ProductSlide/ProductSlide';
import './ProductsList.css';

export function ProductsList() {
  return (
    <section className="tanvox-products-products-list">
      <div className="tanvox-products-products-list-intro">
        <p className="tanvox-products-products-list-eyebrow">Our products</p>
        <h2 className="tanvox-products-products-list-title">Platforms, built and run by Tanvox</h2>
      </div>

      <div className="tanvox-products-products-list-cards">
        {PRODUCTS.map((product) => (
          <ProductSlide key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
