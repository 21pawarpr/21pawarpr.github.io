import { useState } from "react";
import { profile } from "../data/profile";
import { testimonials, clients } from "../data/testimonials";
import TestimonialsModal from "./TestimonialsModal";
import type { Testimonial } from "../data/types";

export default function About() {
  const [activeTestimonial, setActiveTestimonial] = useState<Testimonial | null>(null);

  return (
    <article className="about active" data-page="about">
      <header>
        <h2 className="h2 article-title">About me</h2>
      </header>

      <section className="about-text">
        {profile.aboutParagraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      <section className="service">
        <h3 className="h3 service-title">What I'm doing</h3>

        <ul className="service-list">
          {profile.services.map((service) => (
            <li className="service-item" key={service.title}>
              <div className="service-icon-box">
                <img src={service.icon} alt={`${service.title} icon`} width="40" />
              </div>
              <div className="service-content-box">
                <h4 className="h4 service-item-title">{service.title}</h4>
                <p className="service-item-text">{service.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="testimonials">
        <h3 className="h3 testimonials-title">Testimonials</h3>

        <ul className="testimonials-list has-scrollbar">
          {testimonials.map((t) => (
            <li className="testimonials-item" key={t.name}>
              <div className="content-card" onClick={() => setActiveTestimonial(t)}>
                <figure className="testimonials-avatar-box">
                  <img src={t.avatar} alt={t.name} width="60" />
                </figure>
                <h4 className="h4 testimonials-item-title">
                  {t.name} [{t.org}]
                </h4>
                <div className="testimonials-text">
                  <p>{t.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <TestimonialsModal testimonial={activeTestimonial} onClose={() => setActiveTestimonial(null)} />
      </section>

      <section className="clients">
        <h3 className="h3 clients-title">Organizations</h3>

        <ul className="clients-list has-scrollbar">
          {clients.map((c) => (
            <li className="clients-item" key={c.name}>
              <a href={c.url} target="_blank" rel="noreferrer">
                <img src={c.logo} alt={`${c.name} logo`} />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
