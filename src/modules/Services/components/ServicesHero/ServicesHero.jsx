import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import "./ServicesHero.css";

gsap.registerPlugin(SplitText);

function ServicesHero() {
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);

  useLayoutEffect(() => {
    const heading = headingRef.current;
    const paragraph = paragraphRef.current;

    // Respect users who prefer reduced motion: show the text as-is
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    const splits = [];

    // Hide the text until it's split, so it doesn't flash before animating
    gsap.set([heading, paragraph], { autoAlpha: 0 });

    const start = () => {
      if (cancelled) return;

      gsap.set([heading, paragraph], { autoAlpha: 1 });

      // Heading lines slide up one after another
      splits.push(
        SplitText.create(heading, {
          type: "lines",
          mask: "lines",
          linesClass: "svc-hero-line",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 110,
              opacity: 0,
              duration: 1.4,
              ease: "power3.out",
              stagger: 0.25,
              delay: 0.4,
            });
          },
        })
      );

      // Paragraph lines start after the heading has finished
      splits.push(
        SplitText.create(paragraph, {
          type: "lines",
          mask: "lines",
          linesClass: "svc-hero-line",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 110,
              opacity: 0,
              duration: 1.1,
              ease: "power3.out",
              stagger: 0.15,
              delay: 1.6,
            });
          },
        })
      );
    };

    // Split after fonts load so the line breaks are measured correctly
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    fontsReady.then(start);

    return () => {
      cancelled = true;
      splits.forEach((split) => split.revert());
    };
  }, []);

  return (
    <section className="tanvox-services-hero">
      <div className="tanvox-services-hero-container">
        <h1 ref={headingRef}>
          Everything you need to build,
          <span> secure and run </span>
          your software.
        </h1>

        <p ref={paragraphRef}>
          From intelligent AI solutions to enterprise software,
          cloud infrastructure and ongoing support, we help
          businesses build technology that moves them forward.
        </p>
      </div>
    </section>
  );
}

export default ServicesHero;