"use client";

import { useState } from "react";
import Image from "next/image";

const founders = [
  {
    name: "Vasudha Malu",
    role: "Co-Founder",
    image: "/2.jpeg",
    position: "60% 42%",
  },
  {
    name: "Aishwarya Mundada",
    role: "Co-Founder",
    image: "/1.jpeg",
    position: "50% 42%",
  },
];

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "Content creation, social media management, advertising, e-commerce marketing, growth consultation and branding.",
  },
  {
    question: "Can I request a custom strategy?",
    answer:
      "Yes. Share your business goals with us to discuss a tailored marketing strategy.",
  },
  {
    question: "How much does advertising cost?",
    answer:
      "Budgets depend on your objectives, marketing channels and campaign scope.",
  },
  {
    question: "How do I get started?",
    answer:
      "Send a project inquiry using our contact section to discuss your requirements.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <>
      {/* =========================
          FOUNDERS SECTION
      ========================= */}

      <div className="mj-team" id="founders">
        <div className="mj-team-container">

          {/* LEFT CONTENT */}

          <div className="mj-team-content">
            <div className="eyebrow">
              09 / BEHIND THE BRAND
            </div>

            <h2>
              Two minds.
              <br />
              <span>One vision.</span>
            </h2>

            <p className="mj-team-description">
              Creativity meets strategy. Meet the people
              behind Marketing Jugaad, bringing fresh
              perspectives and meaningful ideas to
              ambitious brands.
            </p>

            <div className="mj-team-label">
              <span />
              Meet our founders
            </div>
          </div>

          {/* RIGHT IMAGES */}

          <div className="mj-team-visual">
            <div
              className="mj-team-circle"
              aria-hidden="true"
            />

            <span
              className="mj-team-star"
              aria-hidden="true"
            >
              ✳
            </span>

            {founders.map((founder, index) => (
              <article
                key={founder.name}
                className={`mj-person mj-person-${index + 1}`}
              >
                <div className="mj-person-image">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    sizes="(max-width: 600px) 42vw, 250px"
                    style={{
                      objectFit: "cover",
                      objectPosition: founder.position,
                    }}
                  />
                </div>

                <div className="mj-person-info">
                  <h3>{founder.name}</h3>
                  <p>{founder.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* =========================
          FAQ SECTION
      ========================= */}

      <section className="faq" id="faq">
        <div className="eyebrow">10 / FAQs</div>

        <h2>Good questions.</h2>

        <p className="faq-description">
          Everything you need to know before we get started.
        </p>

        <div className="faq-list">
          {faqs.map((item, index) => (
            <div
              className={`faq-item ${
                active === index ? "active" : ""
              }`}
              key={item.question}
            >
              <button
                type="button"
                className="faq-question"
                id={`faq-question-${index}`}
                aria-expanded={active === index}
                aria-controls={`faq-answer-${index}`}
                onClick={() =>
                  setActive(
                    active === index ? null : index
                  )
                }
              >
                <span className="faq-number">
                  0{index + 1}
                </span>

                <span className="question-text">
                  {item.question}
                </span>

                <span
                  className="faq-icon"
                  aria-hidden="true"
                >
                  <span />
                  <span />
                </span>
              </button>

              <div
                id={`faq-answer-${index}`}
                className="faq-answer"
                aria-hidden={active !== index}
                aria-labelledby={`faq-question-${index}`}
              >
                <div className="answer-inner">
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style jsx>{`
        /* =========================
           FOUNDERS MAIN SECTION
        ========================= */

        .mj-team {
          width: 100%;
          max-width: 100%;
          height: auto;
          min-height: 0;
          margin: 0;
          padding: 45px 6%;
          box-sizing: border-box;
        }

        .mj-team * {
          box-sizing: border-box;
        }

        .mj-team-container {
          display: grid;
          grid-template-columns:
            minmax(0, 1fr)
            minmax(0, 1fr);
          align-items: center;
          gap: 36px;
          width: 100%;
          max-width: 1280px;
          margin: 0;
          min-width: 0;
        }

        /* =========================
           LEFT CONTENT
        ========================= */

        .mj-team-content {
          width: 100%;
          min-width: 0;
        }

        .mj-team-content .eyebrow {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2px;
          line-height: 1.5;
          margin-bottom: 18px;
          color: #14213d;
        }

        .mj-team-content h2 {
          margin: 0 0 18px;
          padding: 0;
          font-size: clamp(38px, 5vw, 76px);
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -2.5px;
          color: #14213d;
        }

        .mj-team-content h2 span {
          color: #b5a17c;
          font-weight: 600;
        }

        .mj-team-description {
          max-width: 440px;
          margin: 0;
          padding: 0;
          font-size: 16px;
          line-height: 1.75;
          color: #515969;
        }

        .mj-team-label {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 20px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: #14213d;
        }

        .mj-team-label span {
          width: 32px;
          height: 1px;
          background: #b5a17c;
          flex-shrink: 0;
        }

        /* =========================
           RIGHT IMAGE COMPOSITION
        ========================= */

        .mj-team-visual {
          position: relative;
          display: grid;
          grid-template-columns:
            repeat(2, minmax(0, 1fr));
          align-items: start;
          gap: 18px;
          width: 100%;
          max-width: 500px;
          min-width: 0;
          justify-self: start;
          margin: 0;
          padding: 0;
          isolation: isolate;
        }

        .mj-team-circle {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 82%;
          aspect-ratio: 1;
          transform: translate(-50%, -50%);
          border: 1px solid rgba(181, 161, 124, 0.2);
          border-radius: 50%;
          z-index: -1;
          pointer-events: none;
        }

        .mj-team-star {
          position: absolute;
          top: 0;
          right: 0;
          font-size: 24px;
          color: #b5a17c;
          line-height: 1;
          animation: rotateStar 25s linear infinite;
          pointer-events: none;
        }

        /* =========================
           FOUNDER IMAGES
        ========================= */

        .mj-person {
          position: relative;
          width: 100%;
          min-width: 0;
          margin: 0;
          padding: 0;
        }

        .mj-person-2 {
          margin-top: 24px;
        }

        .mj-person-image {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          border-radius: 150px 150px 8px 8px;
          border: 1px solid rgba(181, 161, 124, 0.45);
          background: #eeece5;
          transition: transform 0.4s ease;
        }

        .mj-person-image :global(img) {
          transition: transform 0.6s ease;
        }

        /* =========================
           FOUNDER NAMEPLATES
        ========================= */

        .mj-person-info {
          position: relative;
          z-index: 2;
          width: calc(100% - 14px);
          min-width: 0;
          margin: -20px auto 0;
          padding: 12px 6px;
          background: #14213d;
          color: #ffffff;
          border-radius: 5px;
          border: 1px solid rgba(181, 161, 124, 0.4);
          text-align: center;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
        }

        .mj-person-info h3 {
          margin: 0 0 4px;
          padding: 0;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.4;
          color: #ffffff;
          overflow-wrap: anywhere;
        }

        .mj-person-info p {
          margin: 0;
          padding: 0;
          color: #c7b38f;
          font-size: 10px;
          line-height: 1.5;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        /* HOVER EFFECTS */

        @media (hover: hover) and (pointer: fine) {
          .mj-person:hover .mj-person-image {
            transform: translateY(-4px);
          }

          .mj-person:hover
            .mj-person-image :global(img) {
            transform: scale(1.06);
          }
        }

        @keyframes rotateStar {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        /* =========================
           FAQ SECTION
        ========================= */

        section.faq {
          width: 100%;
          height: auto;
          min-height: 0;
          padding: 40px 6%;
          margin: 0;
          box-sizing: border-box;
        }

        .faq h2 {
          margin: 10px 0 6px;
        }

        .faq-description {
          font-size: 14px;
          opacity: 0.65;
          margin: 0 0 22px;
          line-height: 1.6;
        }

        .faq-list {
          width: 100%;
          max-width: 1280px;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .faq-item {
          min-width: 0;
          border-bottom: 1px solid
            rgba(128, 128, 128, 0.25);
        }

        .faq-question {
          width: 100%;
          min-height: 48px;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px 8px;
          box-sizing: border-box;
          border: none;
          background: transparent;
          color: inherit;
          font: inherit;
          text-align: left;
          cursor: pointer;
          transition: padding 0.3s ease;
        }

        @media (hover: hover) and (pointer: fine) {
          .faq-question:hover {
            padding-left: 13px;
          }
        }

        .faq-question:focus-visible {
          outline: 2px solid #b5a17c;
          outline-offset: 3px;
        }

        .faq-number {
          font-size: 11px;
          font-weight: 500;
          opacity: 0.5;
          flex-shrink: 0;
        }

        .question-text {
          flex: 1;
          min-width: 0;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .faq-icon {
          position: relative;
          width: 28px;
          height: 28px;
          border: 1px solid
            rgba(128, 128, 128, 0.3);
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-shrink: 0;
          transition: transform 0.3s ease;
        }

        .faq-icon span {
          position: absolute;
          width: 10px;
          height: 1.5px;
          background: currentColor;
          transition: transform 0.3s ease;
        }

        .faq-icon span:last-child {
          transform: rotate(90deg);
        }

        .active .faq-icon span:last-child {
          transform: rotate(0deg);
        }

        .active .faq-icon {
          transform: rotate(180deg);
        }

        .faq-answer {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          transition:
            grid-template-rows 0.35s ease,
            opacity 0.3s ease;
        }

        .active .faq-answer {
          grid-template-rows: 1fr;
          opacity: 1;
        }

        .answer-inner {
          min-height: 0;
          min-width: 0;
          overflow: hidden;
        }

        .answer-inner p {
          margin: 0;
          padding: 0 35px 16px;
          font-size: 14px;
          line-height: 1.7;
          opacity: 0.75;
          overflow-wrap: anywhere;
        }

        /* =========================
           LAPTOP / SMALL DESKTOP
        ========================= */

        @media (max-width: 1200px) {
          .mj-team {
            padding: 35px 6%;
          }

          .mj-team-container {
            gap: 28px;
          }

          .mj-team-content h2 {
            font-size: clamp(38px, 5vw, 60px);
          }

          .mj-team-visual {
            max-width: 440px;
            gap: 14px;
          }

          .mj-team-description {
            font-size: 14px;
          }
        }

        /* =========================
           TABLET / IPAD
        ========================= */

        @media (max-width: 900px) {
          .mj-team {
            padding: 30px 5%;
          }

          .mj-team-container {
            gap: 22px;
          }

          .mj-team-content h2 {
            font-size: 42px;
            letter-spacing: -1.5px;
          }

          .mj-team-description {
            font-size: 13px;
          }

          .mj-team-visual {
            gap: 10px;
          }

          .mj-person-info h3 {
            font-size: 13px;
          }

          .mj-person-info p {
            font-size: 9px;
          }

          section.faq {
            padding: 30px 5%;
          }
        }

        /* =========================
           MOBILE DEVICES
        ========================= */

        @media (max-width: 600px) {
          .mj-team {
            padding: 25px 5%;
          }

          .mj-team-container {
            grid-template-columns: minmax(0, 1fr);
            gap: 20px;
          }

          .mj-team-content .eyebrow {
            font-size: 10px;
            margin-bottom: 10px;
          }

          .mj-team-content h2 {
            font-size: clamp(34px, 9vw, 46px);
            letter-spacing: -1.5px;
            margin-bottom: 12px;
          }

          .mj-team-description {
            max-width: 100%;
            font-size: 13px;
            line-height: 1.7;
          }

          .mj-team-label {
            margin-top: 12px;
            font-size: 9px;
          }

          .mj-team-visual {
            max-width: 380px;
            gap: 12px;
            justify-self: start;
          }

          .mj-person-image {
            aspect-ratio: 4 / 5;
            border-radius: 100px 100px 8px 8px;
          }

          .mj-person-2 {
            margin-top: 18px;
          }

          .mj-person-info {
            width: calc(100% - 6px);
            margin-top: -15px;
            padding: 9px 4px;
          }

          .mj-person-info h3 {
            font-size: 12px;
          }

          .mj-person-info p {
            font-size: 8px;
          }

          .mj-team-star {
            font-size: 18px;
          }

          section.faq {
            padding: 25px 5%;
          }

          .faq-description {
            font-size: 12px;
            margin-bottom: 15px;
          }

          .faq-question {
            padding: 13px 4px;
            gap: 10px;
          }

          .question-text {
            font-size: 14px;
          }

          .answer-inner p {
            font-size: 13px;
            padding: 0 25px 13px;
          }

          .faq-icon {
            width: 25px;
            height: 25px;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 360px) {
          .mj-team-container {
            gap: 16px;
          }

          .mj-team-content h2 {
            font-size: 32px;
          }

          .mj-team-visual {
            gap: 8px;
          }

          .mj-person-info h3 {
            font-size: 11px;
          }

          .question-text {
            font-size: 13px;
          }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
          .mj-team *,
          .mj-person-image :global(img),
          .faq * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </>
  );
}