import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { PRODUCTS } from '../../data/productsData';
import { ProductSlide } from '../ProductSlide/ProductSlide';
import './ProductsList.css';

gsap.registerPlugin(ScrollTrigger);

const DOCK_ITEMS = [
  ...PRODUCTS.map((p) => ({ id: p.slug, label: p.name, target: `#product-${p.slug}` })),
  { id: 'custom-products', label: 'Custom products', target: '#custom-products' },
];

export function ProductsList() {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(PRODUCTS[0]?.slug || 'rennto');
  const [showDock, setShowDock] = useState(false);
  const { scrollToTarget } = useMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray('.tanvox-products-bento-card', section);

      const revealTweens = cards.map((card, i) =>
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 36 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            delay: i === 0 ? 0 : (i % 2) * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          }
        )
      );

      const dockTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top 95%',
        end: 'bottom 88%',
        onToggle: (self) => setShowDock(self.isActive),
      });
      setShowDock(dockTrigger.isActive);

      const activeTriggers = PRODUCTS.map((product) =>
        ScrollTrigger.create({
          trigger: `#product-${product.slug}`,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            if (self.isActive) setActiveId(product.slug);
          },
        })
      );

      return () => {
        revealTweens.forEach((t) => t.kill());
        dockTrigger.kill();
        activeTriggers.forEach((t) => t.kill());
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="tanvox-products-products-list">
      <div className="tanvox-products-products-list-container">
        <header className="tanvox-products-products-list-intro">
          <p className="tanvox-products-products-list-eyebrow">Our products</p>
          <h2 className="tanvox-products-products-list-title">Platforms, built and run by Tanvox</h2>
          <p className="tanvox-products-products-list-lead">
            Each product solves a real operational workflow end to end—designed, hosted, and maintained in-house.
          </p>
        </header>

        <div className="tanvox-products-bento-grid">
          {PRODUCTS.map((product, index) => (
            <ProductSlide
              key={product.slug}
              product={product}
              index={index}
              featured={index === 0}
            />
          ))}
        </div>

        <nav
          className={`tanvox-products-dock${showDock ? ' is-visible' : ''}`}
          aria-label="Product sections"
          aria-hidden={!showDock}
        >
          {DOCK_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              tabIndex={showDock ? 0 : -1}
              className={`tanvox-products-dock-pill${activeId === item.id ? ' is-active' : ''}`}
              onClick={() => {
                setActiveId(item.id);
                scrollToTarget(item.target);
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
