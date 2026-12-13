import { useEffect, useState } from "react";

const slides = [
  {
    eyebrow: "Traditional taste, modern table",
    title: "For the love of delicious food",
    text: "Bring your friends and family for bold flavors, warm service, and a dining room made for good memories.",
    button: { label: "View Our Menu", href: "#menu" },
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=85",
  },
  {
    eyebrow: "Fresh plates every season",
    title: "Flavors inspired by the world",
    text: "Indian comfort, Asian sparkle, Italian classics, and house-made desserts under one Urban Flavors roof.",
    button: { label: "Book a Table", href: "#reservation" },
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1800&q=85",
  },
  {
    eyebrow: "Amazing and memorable",
    title: "Where every flavor tells a story",
    text: "Comforting, colorful, and plated with care for students, families, celebrations, and everyday cravings.",
    button: { label: "Contact Us", href: "#reservation" },
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=85",
  },
];

function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="home" aria-label="Urban Flavors hero">
      {slides.map((slide, index) => (
        <div
          key={slide.title}
          className={`hero-slide ${index === active ? "is-active" : ""}`}
          style={{ "--hero-image": `url(${slide.image})` }}
        >
          <p className="eyebrow">{slide.eyebrow}</p>
          <h1>{slide.title}</h1>
          <p>{slide.text}</p>
          <a className="btn primary" href={slide.button.href}>
            {slide.button.label}
          </a>
        </div>
      ))}

      <div className="hero-controls" aria-label="Hero slider controls">
        <button type="button" onClick={() => setActive((active - 1 + slides.length) % slides.length)}>
          &larr;
        </button>
        <button type="button" onClick={() => setActive((active + 1) % slides.length)}>
          &rarr;
        </button>
      </div>
    </section>
  );
}

export default Hero;
