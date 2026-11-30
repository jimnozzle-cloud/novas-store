import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    number: "01",
    title: "Intelligence",
    description: "Technology that understands, adapts and evolves with you.",
    icon: "✳",
  },
  {
    number: "02",
    title: "Performance",
    description: "Engineered for speed, precision and seamless experiences.",
    icon: "⌁",
  },
  {
    number: "03",
    title: "Design",
    description: "Every detail has a purpose. Every interaction feels natural.",
    icon: "◈",
  },
];

export default function TechnologySection() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".technology-heading", {
        y: 60,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: ".technology-section",
          start: "top 80%",
        },
      });

      gsap.from(".technology-card", {
        y: 70,
        opacity: 0,
        stagger: 0.2,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".technology-grid",
          start: "top 85%",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="technology-section" id="technology">
      <div className="technology-heading">
        <span>THE NOVA PHILOSOPHY / 02</span>
        <h2>
          Innovation isn't about
          <span> what exists.</span>
          <br />
          It's about what comes next.
        </h2>
        <p>
          We combine intelligent engineering, thoughtful design
          and ambitious ideas to create something extraordinary.
        </p>
      </div>

      <div className="technology-grid">
        {features.map((feature) => (
          <article className="technology-card" key={feature.number}>
            <div className="technology-card-top">
              <span>{feature.number}</span>
              <span>{feature.icon}</span>
            </div>

            <h3>{feature.title}</h3>
            <p>{feature.description}</p>

            <span className="technology-arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}
