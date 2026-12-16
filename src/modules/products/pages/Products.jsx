import { usePageMeta } from '../../../hooks/usePageMeta';
import { ProductsHero } from '../components/ProductsHero/ProductsHero';
import { ProductsList } from '../components/ProductsList/ProductsList';
import { CustomProducts } from '../components/CustomProducts/CustomProducts';
import { ProductsCta } from '../components/ProductsCta/ProductsCta';
import './Products.css';

export function Products() {
  usePageMeta(
    'Products by Tanvox: learning, marketing, rental and business platforms',
    'TX-Pathwing, Uniflue and RennTO: products built and run by Tanvox Technologies.'
  );

  return (
    <div className="tanvox-pg-page tanvox-products-page-products-page">
      <ProductsHero />
      <ProductsList />
      <div id="custom-products">
        <CustomProducts />
      </div>
      <ProductsCta />
    </div>
  );
}
