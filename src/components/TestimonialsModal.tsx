import type { Testimonial } from "../data/types";

interface TestimonialsModalProps {
  testimonial: Testimonial | null;
  onClose: () => void;
}

export default function TestimonialsModal({ testimonial, onClose }: TestimonialsModalProps) {
  const active = testimonial !== null;

  return (
    <div className={`modal-container${active ? " active" : ""}`} data-modal-container>
      <div className={`overlay${active ? " active" : ""}`} onClick={onClose} data-overlay></div>

      <section className="testimonials-modal">
        <button className="modal-close-btn" onClick={onClose} data-modal-close-btn>
          <ion-icon name="close-outline"></ion-icon>
        </button>

        {testimonial && (
          <>
            <div className="modal-img-wrapper">
              <figure className="modal-avatar-box">
                <img src={testimonial.avatar} alt={testimonial.name} width="80" />
              </figure>
              <img src="/images/icon-quote.svg" alt="quote icon" />
            </div>

            <div className="modal-content">
              <h4 className="h3 modal-title">{testimonial.name}</h4>
              <time dateTime={testimonial.date}>
                {new Date(testimonial.date).toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
              <div>
                <p>{testimonial.text}</p>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
