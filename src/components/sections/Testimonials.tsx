import { useEffect, useState } from "react";
import { testimonialsData } from "../../data/data";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const total = testimonialsData.length;
  const previousIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  useEffect(() => {
    if (reducedMotion || isPaused || total < 2) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, 5500);

    return () => window.clearInterval(interval);
  }, [isPaused, reducedMotion, total]);

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + total) % total);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % total);
  };

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">
        <div className="testimonials-heading">
          <span className="testimonials-eyebrow"><span />TÉMOIGNAGES</span>
          <h2>Ce que mes clients <span>disent de moi.</span></h2>
          <p>Chaque collaboration est une occasion de transformer une idée en une expérience web réussie.</p>
        </div>

        <div
          className="testimonial-stage"
          aria-label="Témoignages clients"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {testimonialsData.map((item, index) => {
            const cardPosition =
              index === activeIndex
                ? "is-active"
                : index === previousIndex
                  ? "is-prev"
                  : index === nextIndex
                    ? "is-next"
                    : "";

            return (
              <article
                key={item.author + index}
                className={`testimonial-card ${cardPosition}`}
                aria-hidden={index !== activeIndex}
              >
                <div className="testimonial-card__top">
                  <span className="testimonial-quote-icon">“</span>
                  <span className="testimonial-number">
                    {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                  </span>
                </div>

                <img
                  className="testimonial-avatar"
                  src={item.image}
                  alt={item.imageAlt}
                  draggable={false}
                />

                <div className="testimonial-card__content">
                  <p className="testimonial-quote">{item.quote}</p>
                  <div className="testimonial-card__author">
                    <h3>{item.author}</h3>
                    <span>{item.role}</span>
                  </div>
                </div>

                <div className="testimonial-card__bottom">
                  <div className="testimonial-stars" aria-label="5 étoiles">★★★★★</div>
                  <span>COLLABORATION</span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="testimonial-controls">
          <button
            className="testimonial-arrow"
            type="button"
            aria-label="Témoignage précédent"
            onClick={showPrevious}
            disabled={total < 2}
          >←</button>

          <div className="testimonial-dots" aria-label="Choisir un témoignage">
            {testimonialsData.map((item, index) => (
              <button
                key={item.author + index}
                className={`testimonial-dot ${index === activeIndex ? "is-active" : ""}`}
                type="button"
                aria-label={`Afficher le témoignage ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>

          <button
            className="testimonial-arrow"
            type="button"
            aria-label="Témoignage suivant"
            onClick={showNext}
            disabled={total < 2}
          >→</button>
        </div>
      </div>
    </section>
  );
}
