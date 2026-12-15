import { Navigate, Route, Routes } from 'react-router-dom';
import { Home } from '../../modules/home/pages/Home';
import { About } from '../../modules/about/pages/About';
import Services from '../../modules/Services/pages/Services';
import ServiceDetail from '../../modules/Services/pages/ServiceDetail';
import { Industries } from '../../modules/industries/pages/Industries';
import { Products } from '../../modules/products/pages/Products';
import { ProductDetail } from '../../modules/products/pages/ProductDetail';
import { Careers } from '../../modules/careers/pages/Careers';
import { Collaborations } from '../../modules/collaborations/pages/Collaborations';
import { Contact } from '../../modules/contact/pages/Contact';
import { GetQuote } from '../../modules/contact/pages/GetQuote';
import NotFound from '../../modules/system/pages/NotFound';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/industries" element={<Industries />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:slug" element={<ProductDetail />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/:slug" element={<ServiceDetail />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/collaborations" element={<Collaborations />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/get-a-quote" element={<GetQuote />} />

      {/* Old and alternate addresses */}
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      <Route path="/about.html" element={<Navigate to="/about" replace />} />
      <Route path="/collaboration" element={<Navigate to="/collaborations" replace />} />
      <Route path="/partners" element={<Navigate to="/collaborations" replace />} />
      <Route path="/portfolio" element={<Navigate to="/products" replace />} />
      <Route path="/solutions" element={<Navigate to="/services/enterprise-platforms" replace />} />
      <Route path="/get-quote" element={<Navigate to="/get-a-quote" replace />} />
      <Route path="/start-project" element={<Navigate to="/get-a-quote" replace />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
