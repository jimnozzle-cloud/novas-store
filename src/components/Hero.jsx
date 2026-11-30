import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".hero-tag", {
        y: 25,
        opacity: 0,
        duration: 0.8,
      })
      .from(".hero-title", {
        y: 100,
        opacity: 0,
        duration: 1.1,
        ease: "power4.out",
      }, "-=0.4")
      .from(".hero-description, .hero-actions", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
      }, "-=0.5")
      .from(".hero-object", {
        scale: 0.7,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
      }, "-=0.8");

      gsap.to(".hero-object", {
        y: -18,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-content">

        <div className="hero-tag">
          <span className="status-dot"></span>
          THE NEXT GENERATION OF TECHNOLOGY
        </div>

        <h1 className="hero-title">
          Beyond the
          <br />
          <span>ordinary.</span>
        </h1>

        <p className="hero-description">
          Discover a new dimension of technology.
          Designed with precision. Built for tomorrow.
        </p>

        <div className="hero-actions">
          <a href="#products" className="primary-button">
            Discover NOVA ↗
          </a>

          <a href="#technology" className="secondary-button">
            Our technology
          </a>
        </div>

      </div>

      <div className="hero-visual">
        <div className="hero-object">
          <div className="orb">
            <div className="orb-inner"></div>
          </div>
        </div>

        <div className="visual-label">
          <span>01 / 03</span>
          <span>ENGINEERED FOR TOMORROW</span>
        </div>
      </div>

      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE ↓</span>
        <span>EST. 2026</span>
      </div>
    </section>
  );
}