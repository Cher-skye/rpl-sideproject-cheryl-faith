"use client";

import "./Sec1.css";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const textData = {
  title: "Instant collaboration\nfor remote teams",
  desc: "All-in-one place for your remote team to\nchat, collaborate and track project progress.",
  placeholder: "Email",
  heroCta: "Get Early Access",
};

export default function Sec1() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animasi saat page load
      gsap.from(".content-container > *", {
        y: 59,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });

      // Timeline animasi saat scroll
      const tl = gsap.timeline().to(".content-container h1", {
        duration: 2,
      });

      // ScrollTrigger setup
      ScrollTrigger.create({
        trigger: sectionRef.current,
        scrub: true,
        start: "top top",
        end: "+=100%",
        animation: tl,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
      <section ref={sectionRef} className="main-section section-1">
        <div className="wrap-container">
          <div className="content-container">
            <h1>{textData.title}</h1>
            <p>{textData.desc}</p>

            <form className="hero-form" onSubmit={(e) => e.preventDefault()}>
              <div className="input-wrapper">
                <input
                    type="email"
                    placeholder={textData.placeholder}
                    required
                />
                <span className="arrow-icon">
                <Image
                    src="/arrow.png"
                    alt="arrow"
                    width={24}
                    height={24}
                />
              </span>
              </div>
              <button type="submit" className="btn-primary">
                {textData.heroCta}
              </button>
            </form>
          </div>
        </div>
      </section>
  );
}
