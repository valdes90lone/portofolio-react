import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCreative, A11y } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import "swiper/css/effect-creative";
import { testimonialsData } from "../../data/data";

export default function Testimonials() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">
        <div className="testimonials-heading">
          <span className="testimonials-eyebrow"><span />TÉMOIGNAGES</span>
          <h2>Ce que mes clients <span>disent de moi.</span></h2>
          <p>Chaque collaboration est une occasion de transformer une idée en une expérience web réussie.</p>
        </div>

        <Swiper
          className="testimonial-stage"
          modules={[Autoplay, EffectCreative, A11y]}
          onSwiper={setSwiper}
          onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
          effect="creative"
          centeredSlides
          slidesPerView="auto"
          loop={testimonialsData.length > 2}
          grabCursor
          watchSlidesProgress
          creativeEffect={{
            limitProgress: 1,
            perspective: true,
            prev: {
              translate: ["30%", 0, -100],
              rotate: [0, 0, -8],
              scale: 0.94,
              opacity: 0.62,
            },
            next: {
              translate: ["-30%", 0, -100],
              rotate: [0, 0, 8],
              scale: 0.94,
              opacity: 0.62,
            },
          }}
          autoplay={reducedMotion ? false : {
            delay: 5500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={600}
          a11y={{
            prevSlideMessage: "Témoignage précédent",
            nextSlideMessage: "Témoignage suivant",
          }}
        >
          {testimonialsData.map((item, index) => (
            <SwiperSlide key={item.author + index}>
              <article className="testimonial-card">
                <div className="testimonial-card__top">
                  <span className="testimonial-quote-icon">“</span>
                  <span className="testimonial-number">
                    {String(index + 1).padStart(2, "0")} / {String(testimonialsData.length).padStart(2, "0")}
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
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="testimonial-controls">
          <button
            className="testimonial-arrow"
            type="button"
            aria-label="Témoignage précédent"
            onClick={() => swiper?.slidePrev()}
          >←</button>
          <div className="testimonial-dots" aria-label="Choisir un témoignage">
            {testimonialsData.map((item, index) => (
              <button
                key={item.author + index}
                className={`testimonial-dot ${index === activeIndex ? "is-active" : ""}`}
                type="button"
                aria-label={`Afficher le témoignage ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => swiper?.slideToLoop(index)}
              />
            ))}
          </div>
          <button
            className="testimonial-arrow"
            type="button"
            aria-label="Témoignage suivant"
            onClick={() => swiper?.slideNext()}
          >→</button>
        </div>
      </div>
    </section>
  );
}
