
"use client";

import { useState } from "react";

const projects = [
  {
    id: 1,
    brand: "AUREL",
    title: "Luxury in every detail.",
    category: "brand",
    service: "Brand Identity & Strategy",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&auto=format&fit=crop",
    year: "01",
  },
  {
    id: 2,
    brand: "BREW THEORY",
    title: "More than just coffee.",
    category: "social",
    service: "Social Media & Content",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&auto=format&fit=crop",
    year: "02",
  },
  {
    id: 3,
    brand: "STRIDE",
    title: "Made to move.",
    category: "commerce",
    service: "E-commerce Marketing",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&auto=format&fit=crop",
    year: "03",
  },
  {
    id: 4,
    brand: "NOVA TECH",
    title: "The future starts here.",
    category: "ads",
    service: "Performance Marketing",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900&auto=format&fit=crop",
    year: "04",
  },
  {
    id: 5,
    brand: "VERDÉ",
    title: "Naturally different.",
    category: "brand",
    service: "Creative Branding",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&auto=format&fit=crop",
    year: "05",
  },
];

const filters = [
  { label: "All Work", value: "all" },
  { label: "Branding", value: "brand" },
  { label: "Social Media", value: "social" },
  { label: "E-commerce", value: "commerce" },
  { label: "Advertising", value: "ads" },
];

export default function Work() {
  const [category, setCategory] = useState("all");

  const filteredProjects = projects.filter(
    (project) =>
      category === "all" || project.category === category
  );

  return (
    <section className="dark work-section" id="work">

      {/* Section Heading */}
      <div className="sectionhead work-heading">
        <div>
          <div className="eyebrow">
            04 / Creative concepts
          </div>

          <h2>
            Work that <em>moves.</em>
          </h2>
        </div>

        <p>
          Different brands. Different challenges.
          One creative mindset.
        </p>
      </div>

      {/* Category Filters */}
      <div className="filters work-filters">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter.value}
            onClick={() => setCategory(filter.value)}
            className={
              category === filter.value ? "active" : ""
            }
            aria-pressed={category === filter.value}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <div className="workgrid project-grid" key={category}>
        {filteredProjects.map((project, index) => (
          <article
            className="work project-card"
            key={project.id}
            data-cat={project.category}
            style={{
              animationDelay: `${index * 70}ms`,
            }}
          >
            <div className="project-image">
              <img
                src={project.image}
                alt={`${project.brand} campaign concept`}
                loading="lazy"
                decoding="async"
              />

              <div className="image-overlay" />

              <span className="concept-label">
                Creative Concept
              </span>

              <span className="project-number">
                / {project.year}
              </span>

              <div className="image-brand">
                {project.brand}
              </div>
            </div>

            <div className="project-info">
              <div>
                <span className="project-category">
                  {project.service}
                </span>

                <h3>{project.title}</h3>

                <p>{project.brand} / Concept Campaign</p>
              </div>

              <span
                className="project-arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Concept Disclosure */}
      <div className="work-note">
        <span className="note-dot" />
        Illustrative campaign concepts created for
        demonstration purposes, not confirmed client projects.
      </div>

      {/* Compact CTA */}
      <div className="work-cta">
        <p>Have a brand with a story to tell?</p>

        <a href="#contact">
          Let's create something together
          <span> ↗</span>
        </a>
      </div>

      <style jsx>{`
        .work-section {
          padding-top: 55px;
          padding-bottom: 45px;
        }

        .work-heading {
          margin-bottom: 24px;
          gap: 20px;
        }

        .work-heading h2 {
          margin-bottom: 0;
        }

        .work-heading p {
          max-width: 320px;
          font-size: 14px;
          line-height: 1.7;
          opacity: 0.75;
        }

        .work-filters {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          margin: 20px 0 25px;
        }

        .work-filters button {
          padding: 9px 17px;
          border: 1px solid #e5d8bb35;
          border-radius: 30px;
          background: transparent;
          color: inherit;
          font: inherit;
          font-size: 12px;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .work-filters button:hover {
          background: #e5d8bb15;
          border-color: #e5d8bb;
        }

        .work-filters button.active {
          background: #e5d8bb;
          color: #12203f;
          border-color: #e5d8bb;
        }

        .project-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .project-card {
          min-width: 0;
          overflow: hidden;
          padding: 0;
          border: 1px solid #e5d8bb20;
          border-radius: 12px;
          background: #ffffff04;
          animation: reveal 0.5s ease both;
          transition:
            transform 0.35s ease,
            border-color 0.35s ease;
        }

        .project-card:hover {
          transform: translateY(-5px);
          border-color: #e5d8bb70;
        }

        .project-image {
          position: relative;
          aspect-ratio: 16 / 11;
          overflow: hidden;
          isolation: isolate;
          background: #24334d;
        }

        .project-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 0;
          transition: transform 0.7s ease;
        }

        .project-card:hover .project-image img {
          transform: scale(1.07);
        }

        .image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.3),
            transparent 35%,
            rgba(0, 0, 0, 0.65)
          );
          pointer-events: none;
        }

        .concept-label {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 6px 10px;
          border: 1px solid #ffffff40;
          border-radius: 30px;
          background: #00000035;
          backdrop-filter: blur(10px);
          color: white;
          font-size: 10px;
        }

        .project-number {
          position: absolute;
          top: 15px;
          right: 15px;
          color: white;
          font-size: 11px;
        }

        .image-brand {
          position: absolute;
          left: 16px;
          right: 16px;
          bottom: 16px;
          color: white;
          font-size: clamp(22px, 2.7vw, 38px);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: 2px;
          overflow-wrap: anywhere;
          transition: transform 0.4s ease;
        }

        .project-card:hover .image-brand {
          transform: translateY(-4px);
        }

        .project-info {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 16px;
        }

        .project-info > div {
          min-width: 0;
        }

        .project-category {
          display: block;
          font-size: 10px;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          opacity: 0.65;
        }

        .project-info h3 {
          font-size: clamp(17px, 1.6vw, 22px);
          line-height: 1.4;
          margin: 6px 0;
          font-weight: 600;
        }

        .project-info p {
          margin: 0;
          font-size: 11px;
          opacity: 0.6;
        }

        .project-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 35px;
          height: 35px;
          border: 1px solid #e5d8bb40;
          border-radius: 50%;
          font-size: 18px;
          flex-shrink: 0;
          transition: all 0.35s ease;
        }

        .project-card:hover .project-arrow {
          background: #e5d8bb;
          color: #12203f;
          transform: rotate(8deg);
        }

        .work-note {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
          font-size: 11px;
          line-height: 1.6;
          opacity: 0.65;
        }

        .note-dot {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #e5d8bb;
        }

        .work-cta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 25px;
          padding-top: 20px;
          border-top: 1px solid #e5d8bb25;
        }

        .work-cta p {
          margin: 0;
          font-size: 14px;
          opacity: 0.75;
        }

        .work-cta a {
          font-size: 13px;
          font-weight: 500;
          color: inherit;
          text-decoration: none;
        }

        .work-cta a:hover {
          text-decoration: underline;
          text-underline-offset: 5px;
        }

        .work-cta a span {
          display: inline-block;
          transition: transform 0.3s ease;
        }

        .work-cta a:hover span {
          transform: translate(3px, -3px);
        }

        @keyframes reveal {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Large Desktop */
        @media (min-width: 1600px) {
          .project-grid {
            gap: 24px;
          }
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .project-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 15px;
          }

          .image-brand {
            font-size: 30px;
          }
        }

        /* Mobile */
        @media (max-width: 600px) {
          .work-section {
            padding-top: 30px;
            padding-bottom: 30px;
          }

          .work-heading {
            margin-bottom: 15px;
          }

          .work-heading p {
            font-size: 13px;
          }

          .work-filters {
            gap: 6px;
            margin: 15px 0 18px;
          }

          .work-filters button {
            padding: 8px 12px;
            font-size: 11px;
          }

          .project-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 14px;
          }

          .project-image {
            aspect-ratio: 16 / 10;
          }

          .project-info {
            padding: 14px;
          }

          .image-brand {
            font-size: 27px;
          }

          .work-cta {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        /* Small Mobile */
        @media (max-width: 360px) {
          .work-filters button {
            font-size: 10px;
            padding: 7px 10px;
          }

          .image-brand {
            font-size: 22px;
          }

          .project-info h3 {
            font-size: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .work-section *,
          .work-section *::before,
          .work-section *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
