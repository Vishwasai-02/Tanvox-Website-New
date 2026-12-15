import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Observer } from 'gsap/Observer';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../../../../components/common/Button/Button';
import { Section, SiteLink } from '../../../../components/shared/PageKit/PageKit';
import { PRODUCTS } from '../../../products/data/productsData';
import './ProductsShowcase.css';

gsap.registerPlugin(Observer, ScrollTrigger);

const PRODUCT_IMAGES = {
  rennto: '/assets/Products/Rennto.jpeg',
  txpathwing: '/assets/Products/TXPathwing.jpg',
};

const SHOWCASE_PRODUCTS = PRODUCTS.map((product) => ({
  ...product,
  showcaseImage: PRODUCT_IMAGES[product.slug] || product.image,
}));

export function ProductsShowcase() {
  const stageRef = useRef(null);
  const detailsRef = useRef(null);
  const activeIndexRef = useRef(0);
  const selectRef = useRef(() => {});
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProduct = SHOWCASE_PRODUCTS[activeIndex];

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || SHOWCASE_PRODUCTS.length < 1) return undefined;

    const cards = gsap.utils.toArray('.tanvox-home-products-showcase-card', stage);
    const count = cards.length;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let scrollCooldown;

    const getDistance = (index, current) =>
      ((((index - current + count / 2) % count) + count) % count) - count / 2;

    const positionCards = (current, immediate = false) => {
      cards.forEach((card, index) => {
        const distance = getDistance(index, current);
        const visible = Math.abs(distance) <= 1;
        const vars = {
          xPercent: distance * 82 - 50,
          yPercent: -50,
          scale: distance === 0 ? 1 : 0.78,
          autoAlpha: distance === 0 ? 1 : visible ? 0.54 : 0,
          zIndex: distance === 0 ? 3 : visible ? 2 : 1,
          duration: prefersReducedMotion ? 0 : 0.8,
          ease: 'power3.inOut',
          overwrite: true,
        };

        gsap[immediate ? 'set' : 'to'](card, vars);
      });
    };

    const select = (index) => {
      const next = gsap.utils.wrap(0, count, index);
      if (next === activeIndexRef.current) return;

      activeIndexRef.current = next;
      positionCards(next);
      setActiveIndex(next);
    };

    selectRef.current = select;
    positionCards(activeIndexRef.current, true);

    const autoplay = prefersReducedMotion
      ? null
      : gsap.delayedCall(2, () => {
          selectRef.current((activeIndexRef.current + 1) % count);
        }).repeat(-1);
    autoplay?.pause();

    const handleScroll = (direction) => {
      if (scrollCooldown) return;
      selectRef.current(activeIndexRef.current + direction);
      scrollCooldown = gsap.delayedCall(0.55, () => {
        scrollCooldown = undefined;
      });
    };

    const observer = Observer.create({
      target: stage.querySelector('.tanvox-home-products-showcase-cards'),
      type: 'wheel,touch',
      onDown: () => handleScroll(1),
      onUp: () => handleScroll(-1),
      tolerance: 24,
      preventDefault: false,
    });

    const visibilityTrigger = ScrollTrigger.create({
      trigger: stage,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? autoplay?.play() : autoplay?.pause()),
    });

    if (visibilityTrigger.isActive) autoplay?.play();

    return () => {
      observer.kill();
      visibilityTrigger.kill();
      autoplay?.kill();
      scrollCooldown?.kill();
      selectRef.current = () => {};
    };
  }, []);

  useLayoutEffect(() => {
    if (!detailsRef.current) return undefined;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tween = gsap.fromTo(
      detailsRef.current,
      { autoAlpha: 0, y: prefersReducedMotion ? 0 : 16 },
      { autoAlpha: 1, y: 0, duration: prefersReducedMotion ? 0 : 0.45, ease: 'power2.out' }
    );
    return () => tween.kill();
  }, [activeIndex]);

  return (
    <div id="products">
      <Section
        eyebrow="Products"
        title="Products we build and own"
        lead="We run what we build, so you get engineers who know products from the inside."
      >
        <div
          ref={stageRef}
          className="tanvox-home-products-showcase"
        >
          <div className="tanvox-home-products-showcase-carousel">
            <ul className="tanvox-home-products-showcase-cards" aria-label="Select a product">
              {SHOWCASE_PRODUCTS.map((product, index) => (
                <li className="tanvox-home-products-showcase-card" key={product.slug}>
                  <button
                    className="tanvox-home-products-showcase-card-button"
                    type="button"
                    aria-label={`Show ${product.name} details`}
                    aria-pressed={index === activeIndex}
                    onClick={() => selectRef.current(index)}
                  >
                    <span className="tanvox-home-products-showcase-card-image">
                      <img src={product.showcaseImage} alt="" loading={index === 0 ? 'eager' : 'lazy'} />
                    </span>
                    <span className="tanvox-home-products-showcase-card-caption">
                      <span>Product {String(index + 1).padStart(2, '0')}</span>
                      <strong>{product.name}</strong>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="tanvox-home-products-showcase-hint" aria-hidden="true">
              Scroll over the products or select a card
            </p>
          </div>

          <article className="tanvox-home-products-showcase-details" ref={detailsRef}>
            <p className="tanvox-home-products-showcase-index">
              {String(activeIndex + 1).padStart(2, '0')} <span>/</span>{' '}
              {String(SHOWCASE_PRODUCTS.length).padStart(2, '0')}
              {activeProduct.status && <span className="tanvox-home-products-showcase-status">{activeProduct.status}</span>}
            </p>
            <h3>{activeProduct.name}</h3>
            <p className="tanvox-home-products-showcase-promise">
              {activeProduct.promise || activeProduct.line}
            </p>
            <ul className="tanvox-home-products-showcase-features">
              {activeProduct.features.slice(0, 3).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <SiteLink
              to={`/products/${activeProduct.slug}`}
              className="tanvox-home-products-showcase-link"
            >
              Explore {activeProduct.name} <span aria-hidden="true">↗</span>
            </SiteLink>
          </article>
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
