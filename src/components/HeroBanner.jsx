import { useEffect, useState } from "react";
import { IconChevronLeft, IconChevronRight } from "./Icons";

const SLIDES = [
  {
    eyebrow: "Autumn — Winter Edit",
    title: "Timeless Essentials, Crafted for Daily Living",
    subtitle: "Curated fragrances, home accents, and everyday goods delivered to your doorstep.",
    cta: "Explore Collection",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80",
    tone: "#233329",
  },
  {
    eyebrow: "Signature Fragrances & Care",
    title: "Refined Scents & Botanical Skincare",
    subtitle: "Discover small-batch perfumes and grooming staples with Cash on Delivery available.",
    cta: "Shop Beauty",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=80",
    tone: "#3B2D26",
  },
  {
    eyebrow: "Living & Decor",
    title: "Warmth & Character for Every Corner",
    subtitle: "Thoughtfully designed home furnishings and modern electronics built to last.",
    cta: "Browse Home",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80",
    tone: "#252B36",
  },
];

export default function HeroBanner({ onExplore }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <div
      className="hero-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="hero-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className="hero-slide"
            style={{ backgroundColor: slide.tone }}
          >
            <img src={slide.image} alt={slide.title} className="hero-img" />
            <div className="hero-overlay" />
            <div className="hero-content">
              <span className="hero-eyebrow">{slide.eyebrow}</span>
              <h1>{slide.title}</h1>
              <p>{slide.subtitle}</p>
              <button type="button" className="btn btn-light" onClick={onExplore}>
                {slide.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="hero-arrow hero-arrow-left"
        onClick={prev}
        aria-label="Previous slide"
      >
        <IconChevronLeft />
      </button>
      <button
        type="button"
        className="hero-arrow hero-arrow-right"
        onClick={next}
        aria-label="Next slide"
      >
        <IconChevronRight />
      </button>

      <div className="hero-dots">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            className={`hero-dot ${idx === index ? "active" : ""}`}
            onClick={() => setIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}