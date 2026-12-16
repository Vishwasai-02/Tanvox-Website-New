import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Observer } from 'gsap/Observer';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../../../../components/common/Button/Button';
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
          autoAlpha: distance === 0 ? 1 : visible ? 0.56 : 0,
          zIndex: distance === 0 ? 3 : visible ? 2 : 1,
          duration: prefersReducedMotion ? 0 : 0.75,
          ease: 'power3.inOut',
          overwrite: true,
        };

        gsap[immediate ? 'set' : 'to'](card, vars);
      });
    };

    const autoplay = prefersReducedMotion
      ? null
      : gsap.delayedCall(2, () => {
          selectRef.current((activeIndexRef.current + 1) % count, false);
        }).repeat(-1);
    autoplay?.pause();

    const select = (index, resetTimer = true) => {
      const next = gsap.utils.wrap(0, count, index);
      if (resetTimer && autoplay) {
        autoplay.restart(true);
      }
      if (next === activeIndexRef.current) return;

      activeIndexRef.current = next;
      positionCards(next);
      setActiveIndex(next);
    };

    selectRef.current = select;
    positionCards(activeIndexRef.current, true);

    const handleScroll = (direction) => {
      if (scrollCooldown) return;
      selectRef.current(activeIndexRef.current + direction, true);
      scrollCooldown = gsap.delayedCall(0.45, () => {
        scrollCooldown = undefined;
      });
    };

    const observer = Observer.create({
      target: stage.querySelector('.tanvox-home-products-showcase-carousel'),
      type: 'wheel,touch',
      onDown: () => handleScroll(1),
      onUp: () => handleScroll(-1),
      tolerance: 12,
      preventDefault: false,
    });

    const visibilityTrigger = ScrollTrigger.create({
      trigger: stage,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? autoplay?.restart(true) : autoplay?.pause()),
    });

    if (visibilityTrigger.isActive) autoplay?.restart(true);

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
      { autoAlpha: 0, y: prefersReducedMotion ? 0 : 14 },
      { autoAlpha: 1, y: 0, duration: prefersReducedMotion ? 0 : 0.42, ease: 'power2.out' }
    );
    return () => tween.kill();
  }, [activeIndex]);

  return (
    <section id="products" className="tanvox-home-products-showcase-section">
      <div className="tanvox-pg-container">
        <header className="tanvox-home-products-showcase-head">
          <div className="tanvox-home-products-showcase-head-copy">
            <span className="tanvox-pg-eyebrow">Products</span>
            <h2 className="tanvox-pg-h2">
              Products we <em className="tanvox-home-products-showcase-em">build and own</em>
            </h2>
            <p className="tanvox-pg-lead">
              We run what we build, so you get engineers who know products from the inside.
            </p>
          </div>
          <div className="tanvox-home-products-showcase-head-cta">
            <Button to="/products" variant="ghost">
              See all products
            </Button>
          </div>
        </header>

        <div ref={stageRef} className="tanvox-home-products-showcase">
          <div className="tanvox-home-products-showcase-carousel">
            <ul className="tanvox-home-products-showcase-cards" aria-label="Select a product">
              {SHOWCASE_PRODUCTS.map((product, index) => (
                <li className="tanvox-home-products-showcase-card" key={product.slug}>
                  <button
                    className="tanvox-home-products-showcase-card-button"
                    type="button"
                    data-product={product.slug}
                    aria-label={`Show ${product.name} details`}
                    aria-pressed={index === activeIndex}
                    onClick={() => selectRef.current(index, true)}
                  >
                    <span className="tanvox-home-products-showcase-card-image">
                      <img src={product.showcaseImage} alt="" loading={index === 0 ? 'eager' : 'lazy'} />
                    </span>
                    <span className="tanvox-home-products-showcase-card-caption">
                      <strong>{product.name}</strong>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <article className="tanvox-home-products-showcase-details" ref={detailsRef}>
            {activeProduct.status && (
              <p className="tanvox-home-products-showcase-index">
                <span className="tanvox-home-products-showcase-status">{activeProduct.status}</span>
              </p>
            )}
            <h3>{activeProduct.name}</h3>
            <p className="tanvox-home-products-showcase-promise">
              {activeProduct.promise || activeProduct.line}
            </p>
            <ul className="tanvox-home-products-showcase-features">
              {activeProduct.features.slice(0, 3).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            {activeProduct.site && (
              <a
                href={activeProduct.site.href}
                target="_blank"
                rel="noopener noreferrer"
                className="tanvox-home-products-showcase-link"
              >
                Explore {activeProduct.name} <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
