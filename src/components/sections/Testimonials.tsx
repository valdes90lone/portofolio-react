import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

const testimonials = [
  {
    image: "https://img.magnific.com/free-photo/confident-leadership-asian-mature-businessman-hand-wear-formal-suit-hand-touch-body-part-head-thinking-posture-while-smart-smiling-look-camera-portrait-studio-shot-white-background_609648-2012.jpg",
    imageAlt: "Portrait du premier client",
    quote: "Julio a su comprendre mes besoins et créer un site professionnel qui correspond parfaitement à mon activité. Une collaboration sérieuse et agréable.",
    author: "Antipas OKE",
    role: "Rédacteur publicitaire",
  },
  {
    image: "https://img.magnific.com/free-photo/portrait-smiling-young-businesswoman-holding-eyeglasses-hand-with-laptop-desk_23-2148087220.jpg",
    imageAlt: "Portrait du deuxième client",
    quote: "Un travail soigné, une bonne communication et une vraie attention portée aux détails. Le résultat final a dépassé mes attentes.",
    author: "Client Exemple",
    role: "Entrepreneur",
  },
  {
    image: "https://img.magnific.com/free-photo/portrait-corporate-woman-working-with-laptop-smiling-looking-assertive-white-background_1258-123334.jpg",
    imageAlt: "Portrait du troisième client",
    quote: "J'ai particulièrement apprécié sa capacité à proposer des solutions et à rendre le projet simple à suivre, de la conception à la livraison.",
    author: "Client Exemple",
    role: "Responsable de projet",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<{ x: number; y: number; id: number } | null>(null);

  const next = () => setActiveIndex((index) => (index + 1) % testimonials.length);
  const previous = () => setActiveIndex((index) => (index - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) next();
    }, 5500);

    return () => window.clearInterval(timer);
  }, [paused]);

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, a, input, select, textarea")) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStart.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    stageRef.current?.classList.add("is-grabbing");
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    if (!start || start.id !== event.pointerId) return;
    pointerStart.current = null;
    stageRef.current?.classList.remove("is-grabbing");

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;
    if (deltaX < 0) next();
    else previous();
  };

  const cancelDrag = () => {
    pointerStart.current = null;
    stageRef.current?.classList.remove("is-grabbing");
  };

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">
        <div className="testimonials-heading">
          <span className="testimonials-eyebrow"><span /> TÉMOIGNAGES</span>
          <h2>Ce que mes clients <span>disent de moi.</span></h2>
          <p>Chaque collaboration est une occasion de transformer une idée en une expérience web réussie.</p>
        </div>

        <div
          className="testimonial-stage"
          id="testimonial-stage"
          ref={stageRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
          }}
          onPointerDown={startDrag}
          onPointerUp={endDrag}
          onPointerCancel={cancelDrag}
          onLostPointerCapture={cancelDrag}
          aria-label="Carrousel de témoignages"
        >
          {testimonials.map((testimonial, index) => {
            const total = testimonials.length;
            const previousIndex = (activeIndex - 1 + total) % total;
            const nextIndex = (activeIndex + 1) % total;
            const stateClass = index === activeIndex ? "is-active" : index === previousIndex ? "is-prev" : index === nextIndex ? "is-next" : "";

            return (
              <article className={`testimonial-card ${stateClass}`} key={testimonial.author + index} aria-hidden={index !== activeIndex}>
                <div className="testimonial-card__top">
                  <span className="testimonial-quote-icon">“</span>
                  <span className="testimonial-number">{String(index + 1).padStart(2, "0")} / 03</span>
                </div>
                <img className="testimonial-avatar" src={testimonial.image} alt={testimonial.imageAlt} draggable={false} />
                <div className="testimonial-card__content">
                  <p className="testimonial-quote">{testimonial.quote}</p>
                  <div className="testimonial-card__author">
                    <h3>{testimonial.author}</h3>
                    <span>{testimonial.role}</span>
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
          <button className="testimonial-arrow" id="testimonial-prev" type="button" aria-label="Témoignage précédent" onClick={previous}>←</button>
          <div className="testimonial-dots" id="testimonial-dots" aria-label="Choisir un témoignage">
            {testimonials.map((testimonial, index) => (
              <button
                className={`testimonial-dot ${index === activeIndex ? "is-active" : ""}`}
                key={testimonial.author + index}
                type="button"
                aria-label={`Afficher le témoignage ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
          <button className="testimonial-arrow" id="testimonial-next" type="button" aria-label="Témoignage suivant" onClick={next}>→</button>
        </div>
      </div>
    </section>
  );
}
