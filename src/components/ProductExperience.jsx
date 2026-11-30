


import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProductExperience() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".experience-content > *", {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".experience-device", {
        scale: 0.7,
        opacity: 0,
        rotateY: 30,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  function handleMouseMove(event) {
    if (window.innerWidth < 768) return;

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -18;
    const rotateY = ((x / rect.width) - 0.5) * 18;

    card.style.transform =
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  function handleMouseLeave() {
    if (!cardRef.current) return;

    cardRef.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg)";
  }

  return (
    <section className="experience-section" ref={sectionRef}>
      <div className="experience-content">
        <span className="experience-label">MEET THE FUTURE / 03</span>

        <h2>
          Meet the new
          <br />
          <span>dimension.</span>
        </h2>

        <p>
          A different perspective on technology.
          Beautifully engineered to make every interaction meaningful.
        </p>

        <a href="#about" className="experience-button">
          Discover the experience ↗
        </a>
      </div>

      <div className="experience-visual">
        <div
          className="experience-device"
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="device-glow"></div>

          <div className="device-orbit orbit-one"></div>
          <div className="device-orbit orbit-two"></div>

          <div className="device-core">
            <span>N</span>
          </div>

          <div className="device-caption">
            <span>NOVA / 001</span>
            <span>FUTURE ENGINEERED</span>
          </div>
        </div>
      </div>
    </section>
  );
}
